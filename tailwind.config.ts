import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { cream: '#FAF8F5', sand: '#E8DCCB', cocoa: '#8B735E', gold: '#C6A46A', ink: '#24211E' }, fontFamily: { serif: ['Georgia', 'serif'] } } }, plugins: [] };
export default config;
