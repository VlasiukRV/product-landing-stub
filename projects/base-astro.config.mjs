// projects/base-astro.config.mjs
import vue from '@astrojs/vue';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Backend that receives /api requests in development. Set BACKEND_URL in the root .env to change it.
const backendUrl = process.env.BACKEND_URL || 'http://host.docker.internal:8000';

// Dev server proxy for /api; production has its own proxy on the server.
function getApiProxy(apiClientId) {
    return {
        '/api': {
            target: backendUrl,
            changeOrigin: true,
            secure: false,
            headers: { 'X-Client-ID': apiClientId },
        },
    };
}

// apiClientId: set it only for sites that call the backend.
// sitemapExclude: paths of pages that must not be in the sitemap, e.g. ['/welcome/'].
export function getBaseConfig(projectDir, siteUrl, { apiClientId, sitemapExclude = [] } = {}) {
    return {
        site: siteUrl,
        base: '/',
        srcDir: './src',
        outDir: `../../storage${projectDir}`,
        output: 'static',
        // Astro 7 defaults to 'jsx', which drops spaces between inline elements on separate lines.
        compressHTML: true,
        integrations: [
            vue(),
            sitemap({ filter: (page) => !sitemapExclude.includes(new URL(page).pathname) }),
        ],
        markdown: {
            shikiConfig: { theme: 'dracula' },
        },
        build: {
            inlineStylesheets: 'always',
            cacheDir: '../../node_modules/.cache/astro',
        },
        vite: {
            plugins: [tailwindcss()],
            cacheDir: '../../node_modules/.cache/vite',
            ...(apiClientId && { server: { proxy: getApiProxy(apiClientId) } }),
        },
        image: {
            domains: [],
            service: {
                entrypoint: 'astro/assets/services/sharp',
            },
        },
        devToolbar: {
            enabled: false
        }
    };
}