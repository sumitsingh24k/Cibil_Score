import { prisma } from '../../config/prisma.js';
import { env } from '../../config/env.js';
// Creates an idempotent email outbox record. Actual transport is intentionally
// provider-agnostic: a deployment worker can claim PENDING rows and deliver them.
export async function queueReminderEmail(userId: string, reminderId: string, scheduledFor: Date) { return prisma.notificationDelivery.upsert({ where: { reminderId_channel_scheduledFor: { reminderId, channel: 'EMAIL', scheduledFor } }, create: { userId, reminderId, scheduledFor, channel: 'EMAIL', status: 'PENDING' }, update: {} }); }
export async function listNotificationDeliveries(userId: string) { return prisma.notificationDelivery.findMany({ where: { userId }, include: { reminder: { select: { lenderName: true, dueDate: true } } }, orderBy: { scheduledFor: 'desc' } }); }

// Called by a protected scheduler. The unique outbox key makes retries and repeated
// scheduler invocations safe: a delivery is sent only once after its status changes.
export async function processDueEmails(now = new Date()) {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) return { processed: 0, skipped: true, reason: 'Email provider is not configured.' };
  const deliveries = await prisma.notificationDelivery.findMany({ where: { status: 'PENDING', scheduledFor: { lte: now }, reminder: { status: 'ACTIVE' } }, include: { user: { select: { email: true } }, reminder: true }, take: 50, orderBy: { scheduledFor: 'asc' } });
  let processed = 0;
  for (const delivery of deliveries) {
    const claim = await prisma.notificationDelivery.updateMany({ where: { id: delivery.id, status: 'PENDING' }, data: { status: 'SKIPPED', errorMessage: 'Delivery in progress' } });
    if (!claim.count) continue;
    try {
      const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: env.EMAIL_FROM, to: [delivery.user.email], subject: `Reminder: ${delivery.reminder.lenderName} payment due`, text: `Your ${delivery.reminder.lenderName} payment is due on ${delivery.reminder.dueDate.toLocaleDateString('en-IN')}. This is a reminder only; review your account directly with the lender.` }) });
      if (!response.ok) throw new Error(await response.text());
      const body = await response.json() as { id?: string };
      await prisma.notificationDelivery.update({ where: { id: delivery.id }, data: { status: 'SENT', sentAt: new Date(), providerMessageId: body.id ?? null, errorMessage: null } }); processed++;
    } catch (error) { await prisma.notificationDelivery.update({ where: { id: delivery.id }, data: { status: 'FAILED', errorMessage: error instanceof Error ? error.message.slice(0, 500) : 'Unknown provider error' } }); }
  }
  return { processed, skipped: false };
}
