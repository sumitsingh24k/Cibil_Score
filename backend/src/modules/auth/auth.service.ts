import { AppError } from '../../shared/errors.js';
import { supabaseAdmin } from '../../config/supabase-admin.js';
import { prisma } from '../../config/prisma.js';
export async function createConfirmedSupabaseUser(email: string, password: string) { const { data, error } = await supabaseAdmin.auth.admin.createUser({ email, password, email_confirm: true }); if (error) { if (error.message.toLowerCase().includes('already')) throw new AppError(409, 'EMAIL_ALREADY_REGISTERED', 'This email already has an account. Please sign in.'); throw new AppError(400, 'SIGNUP_FAILED', error.message); } await prisma.userProfile.upsert({ where: { id: data.user.id }, create: { id: data.user.id, name: email.split('@')[0], email }, update: { email } }); return { id: data.user.id, email: data.user.email }; }
