import type { Config } from 'tailwindcss';
export default { content: ['./index.html', './src/**/*.{ts,tsx}'], theme: { extend: { colors: { ink: '#090d0b', surface: '#101714', lime: '#d9ff72', mint: '#a9d9bd', steel: '#24302b' }, boxShadow: { glow: '0 0 36px rgba(217,255,114,.16)' } } }, plugins: [] } satisfies Config;
