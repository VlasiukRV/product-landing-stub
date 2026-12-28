// projects/olena-vlasiuk-me/astro.config.mjs

import { defineConfig, fontProviders } from 'astro/config';
import { getBaseConfig } from '../base-astro.config.mjs';

const project_dir = '/olena-vlasiuk-me';
const baseConfig = getBaseConfig(project_dir, 'https://olena.vlasiuk.me');

export default defineConfig({
    ...baseConfig,
    // Downloaded at build time and served from the site itself.
    fonts: [{
        provider: fontProviders.google(),
        name: 'Golos Text',
        cssVariable: '--golos-text',
        weights: ['400 700'],
        styles: ['normal'],
        subsets: ['latin', 'latin-ext'],
        fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    }],
});