import { prisma } from '../../config/prisma.js';
import { env } from '../../config/env.js';
import { AppError } from '../../shared/errors.js';
import { getOwnedReport } from '../reports/report.service.js';

type FindingInput = { code: string; severity: string; explanation: string };
type CoachItem = { findingCode: string; explanation: string; recommendedAction: string; priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'REVIEW'; verificationMethod: string };
type GeminiResponse = { candidates?: { content?: { parts?: { text?: string }[] } }[] };
type ChatMessage = { role: 'user' | 'assistant'; content: string };

const coachModels = ['gemini-3.5-flash-lite', 'gemini-flash-lite-latest'];

function buildPrompt(findings: FindingInput[]) {
  return `You are a cautious Indian credit-health education coach. Convert ONLY the supplied deterministic findings into concise JSON. Do not calculate finances, invent facts, predict scores, guarantee outcomes, or claim fraud. Use evidence only from input. Return a JSON array with findingCode, explanation, recommendedAction, priority (LOW|MEDIUM|HIGH|REVIEW), verificationMethod. Findings: ${JSON.stringify(findings)}`;
}

async function requestGuidance(findings: FindingInput[]) {
  let lastStatus = 0;
  for (const model of coachModels) {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: buildPrompt(findings) }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0.2 } }),
    });
    if (response.ok) return response.json() as Promise<GeminiResponse>;
    lastStatus = response.status;
    if (![429, 503].includes(response.status)) break;
  }
  throw new AppError(502, 'GEMINI_UNAVAILABLE', lastStatus === 503 ? 'AI Coach is temporarily busy. Please try again in a moment.' : 'AI Coach request failed. Please try again.');
}

async function requestChat(contents: { role: 'user' | 'model'; parts: { text: string }[] }[]) {
  let lastStatus = 0;
  for (const model of coachModels) {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents, generationConfig: { temperature: 0.35, maxOutputTokens: 700 } }) });
    if (response.ok) return response.json() as Promise<GeminiResponse>;
    lastStatus = response.status;
    if (![429, 503].includes(response.status)) break;
  }
  throw new AppError(502, 'GEMINI_UNAVAILABLE', lastStatus === 503 ? 'AI Coach is temporarily busy. Please try again in a moment.' : 'AI Coach request failed. Please try again.');
}

function parseItems(body: GeminiResponse): CoachItem[] {
  const raw = body.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!raw) throw new AppError(502, 'GEMINI_INVALID_RESPONSE', 'AI Coach returned no guidance.');
  try {
    const items = JSON.parse(raw);
    if (!Array.isArray(items)) throw new Error('Expected an array.');
    return items.filter((item): item is CoachItem => typeof item?.findingCode === 'string' && typeof item?.explanation === 'string' && typeof item?.recommendedAction === 'string' && typeof item?.priority === 'string' && typeof item?.verificationMethod === 'string');
  } catch {
    throw new AppError(502, 'GEMINI_INVALID_RESPONSE', 'AI Coach returned an invalid response.');
  }
}

export async function generateCoachGuidance(userId: string, reportId: string) {
  await getOwnedReport(userId, reportId);
  const findings = await prisma.analysisFinding.findMany({ where: { reportId }, select: { code: true, severity: true, explanation: true } });
  if (!findings.length) throw new AppError(409, 'ANALYSIS_REQUIRED', 'Analyse the report before asking the coach.');
  if (!env.GEMINI_API_KEY) throw new AppError(503, 'GEMINI_NOT_CONFIGURED', 'AI Coach is not configured. Add GEMINI_API_KEY to the backend environment.');

  const items = parseItems(await requestGuidance(findings));
  const allowed = new Set(findings.map((finding) => finding.code));
  return prisma.$transaction(async (tx) => {
    for (const item of items.filter((candidate) => allowed.has(candidate.findingCode))) {
      const evidence = findings.find((finding) => finding.code === item.findingCode)!;
      await tx.coachGuidance.upsert({
        where: { reportId_findingCode_provider: { reportId, findingCode: item.findingCode, provider: 'gemini' } },
        create: { reportId, findingCode: item.findingCode, evidence, explanation: item.explanation, recommendedAction: item.recommendedAction, priority: item.priority, verificationMethod: item.verificationMethod, provider: 'gemini' },
        update: { evidence, explanation: item.explanation, recommendedAction: item.recommendedAction, priority: item.priority, verificationMethod: item.verificationMethod },
      });
    }
    return tx.coachGuidance.findMany({ where: { reportId }, orderBy: { createdAt: 'asc' } });
  });
}

export async function getCoachGuidance(userId: string, reportId: string) {
  await getOwnedReport(userId, reportId);
  return prisma.coachGuidance.findMany({ where: { reportId }, orderBy: { createdAt: 'asc' } });
}

export async function chatWithCoach(userId: string, reportId: string, message: string, history: ChatMessage[]) {
  await getOwnedReport(userId, reportId);
  if (!env.GEMINI_API_KEY) throw new AppError(503, 'GEMINI_NOT_CONFIGURED', 'AI Coach is not configured. Add GEMINI_API_KEY to the backend environment.');
  const findings = await prisma.analysisFinding.findMany({ where: { reportId }, select: { code: true, severity: true, explanation: true } });
  const context = `You are Sure Credit Coach, a friendly Hinglish educational assistant for Indian credit-health questions. Answer simply and practically. You may discuss general CIBIL/credit-score concepts, repayment habits, utilisation, overdue payments, enquiries, and verification. Current deterministic report findings: ${JSON.stringify(findings)}. Never invent personal report facts. Never guarantee score improvement or predict score points. Never claim fraud, give legal advice, recommend new debt, or ask for OTP, password, CVV, PAN, Aadhaar or full account numbers. Mention when the user should verify with a lender, bureau, or qualified adviser.`;
  const safeHistory = history.slice(-8).map((item) => ({ role: item.role === 'assistant' ? 'model' as const : 'user' as const, parts: [{ text: item.content.slice(0, 2000) }] }));
  const body = await requestChat([{ role: 'user', parts: [{ text: context }] }, { role: 'model', parts: [{ text: 'Understood. I will provide cautious educational guidance only.' }] }, ...safeHistory, { role: 'user', parts: [{ text: message }] }]);
  const answer = body.candidates?.[0]?.content?.parts?.map((part) => part.text ?? '').join('').trim();
  if (!answer) throw new AppError(502, 'GEMINI_INVALID_RESPONSE', 'AI Coach returned no answer.');
  return { answer };
}
