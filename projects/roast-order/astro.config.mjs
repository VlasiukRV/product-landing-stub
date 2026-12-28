// projects/roast-order/astro.config.mjs

import { defineConfig } from 'astro/config';
import { getBaseConfig } from '../base-astro.config.mjs';

const project_dir = '/roast-order';
const baseConfig = getBaseConfig(project_dir, 'https://roast-order.tsb-enterprise.com/');

export default defineConfig({
    ...baseConfig
});
