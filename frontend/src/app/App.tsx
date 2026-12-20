import { useEffect, useState } from 'react';
import { AuthPage } from '../features/auth/AuthPage';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { OnboardingPage } from '../features/onboarding/OnboardingPage';
import { api } from '../services/api';
import { supabase } from '../services/supabase';
export default function App() { const [session, setSession] = useState(false); const [ready, setReady] = useState(false); const [onboarded, setOnboarded] = useState(false); useEffect(() => { if (!supabase) return setReady(true); supabase.auth.getSession().then(async ({ data }) => { setSession(Boolean(data.session)); if (data.session) { try { const user = await api<{ financialGoal: string | null }>('/users/me'); setOnboarded(Boolean(user.financialGoal)); } catch { setOnboarded(false); } setReady(true); } else setReady(true); }); const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(Boolean(next))); return () => data.subscription.unsubscribe(); }, []); if (!ready) return <main className="grid min-h-screen place-items-center bg-ink text-lime">Loading Sure…</main>; if (!session) return <AuthPage />; if (!onboarded) return <OnboardingPage onDone={() => setOnboarded(true)} />; return <DashboardPage />; }
