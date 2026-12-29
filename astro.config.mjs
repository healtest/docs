// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

export default defineConfig({
  site: 'https://docs.healtest.dev',
  integrations: [
    starlight({
      title: 'HealTest Docs',
      description:
        'Real-time network chaos engineering, FRRouting BGP failover observability, and open-edge chaos-agent documentation.',
      favicon: '/favicon.svg',
      logo: {
        src: './src/assets/icon.svg',
        alt: 'HealTest',
      },
      pagefind: true,
      lastUpdated: false,
      credits: false,
      social: [
        {
          icon: 'github',
          label: 'HealTest Docs on GitHub',
          href: 'https://github.com/HealTest/docs',
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/HealTest/docs/edit/main/',
      },
      head: [
        {
          tag: 'meta',
          attrs: {
            name: 'theme-color',
            content: '#09090b',
            media: '(prefers-color-scheme: dark)',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'theme-color',
            content: '#f8fafc',
            media: '(prefers-color-scheme: light)',
          },
        },
      ],
      expressiveCode: {
        themes: ['github-dark', 'github-light'],
        styleOverrides: {
          borderRadius: '8px',
          borderWidth: '1px',
          codeFontFamily: 'var(--sl-font-mono)',
          uiFontFamily: 'var(--sl-font)',
        },
      },
      customCss: [
        '@fontsource-variable/geist',
        '@fontsource-variable/geist-mono',
        './src/styles/surgical-noc.css',
      ],
      plugins: [
        starlightLinksValidator({
          errorOnRelativeLinks: true,
          errorOnInvalidHashes: true,
          errorOnLocalLinks: true,
        }),
      ],
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Introduction & Architecture', slug: 'getting-started/architecture' },
            { label: '2-Minute Sandbox Quickstart', slug: 'getting-started/quickstart' },
          ],
        },
        {
          label: 'Security & Safety',
          items: [
            {
              label: 'Security & Safety Model',
              slug: 'security/safety-model',
            },
          ],
        },
        {
          label: 'Chaos Agent',
          items: [
            { label: 'Agent Installation Guide', slug: 'agent/installation' },
            { label: 'Wire Protocol Reference', slug: 'agent/wire-protocol' },
          ],
        },
        {
          label: 'Fault Catalog & Guides',
          items: [
            {
              label: 'Fault Catalog',
              slug: 'reference/fault-catalog',
            },
            {
              label: 'Scenarios & CI Chaos Gate',
              slug: 'guides/scenarios-and-ci-gates',
            },
          ],
        },
        {
          label: 'Compliance & Observability',
          items: [
            {
              label: 'Compliance & Observability',
              slug: 'guides/compliance-and-observability',
            },
          ],
        },
      ],
    }),
  ],
});
