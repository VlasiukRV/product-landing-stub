// projects/owl-solution/astro.config.mjs

import { defineConfig } from 'astro/config';
import { getBaseConfig } from '../base-astro.config.mjs';

const project_dir = '/owl-solution';
const baseConfig = getBaseConfig(project_dir, 'https://owl-solution.tsb-enterprise.com/');

export default defineConfig({
    ...baseConfig
});
