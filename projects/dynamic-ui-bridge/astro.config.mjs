// projects/dynamic-ui-bridge/astro.config.mjs

import { defineConfig } from 'astro/config';
import { getBaseConfig } from '../base-astro.config.mjs';

const project_dir = '/dynamic-ui-bridge';
const baseConfig = getBaseConfig(project_dir, 'https://dynamic-ui.tsb-enterprise.com/');

export default defineConfig({
    ...baseConfig
});
