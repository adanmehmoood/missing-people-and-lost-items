export const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
export const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true' || (!configured && process.env.NEXT_PUBLIC_DEMO_MODE !== 'false');
