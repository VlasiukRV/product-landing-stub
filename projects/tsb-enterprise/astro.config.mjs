// projects/tsb-enterprise/astro.config.mjs

import { defineConfig } from 'astro/config';
import { getBaseConfig } from '../base-astro.config.mjs';

const baseConfig = getBaseConfig('/tsb-enterprise', 'https://tsb-enterprise.com/', { apiClientId: 'client_tsb' });

export default defineConfig({
    ...baseConfig
});