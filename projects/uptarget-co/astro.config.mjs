// projects/uptarget-co/astro.config.mjs

import { defineConfig, fontProviders } from 'astro/config';
import { getBaseConfig } from '../base-astro.config.mjs';

const project_dir = '/uptarget-co';
const baseConfig = getBaseConfig(project_dir, 'https://uptarget.co', { apiClientId: 'client_uptarget_co', sitemapExclude: ['/welcome/'] });

// Downloaded at build time and served from the site itself. Both are variable fonts: one file per subset.
const fontDefaults = {
    provider: fontProviders.google(),
    weights: ['400 700'],
    styles: ['normal'],
    subsets: ['latin', 'latin-ext', 'cyrillic'],
    fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
};

export default defineConfig({
    ...baseConfig,
    fonts: [
        { ...fontDefaults, name: 'Golos Text', cssVariable: '--golos-text' },
        { ...fontDefaults, name: 'Unbounded', cssVariable: '--unbounded' },
    ],
    vite: {
        ...baseConfig.vite,
        css: {
            preprocessorOptions: {
                css: { additionalData: `@reference "tailwindcss";` }
            }
        }
    }
});