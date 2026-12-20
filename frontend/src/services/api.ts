import { supabase } from './supabase';
const baseUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api';
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> { const { data } = await supabase!.auth.getSession(); const response = await fetch(`${baseUrl}${path}`, { ...init, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session?.access_token ?? ''}`, ...init.headers } }); const body = await response.json(); if (!response.ok) throw new Error(body.error?.message ?? 'Request failed'); return body.data; }
