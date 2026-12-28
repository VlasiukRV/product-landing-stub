// projects/quick-test/astro.config.mjs

import { defineConfig } from 'astro/config';
import { getBaseConfig } from '../base-astro.config.mjs';

const project_dir = '/quick-test';
const baseConfig = getBaseConfig(project_dir, 'https://quick-test.tsb-enterprise.com/');

export default defineConfig({
    ...baseConfig
});
