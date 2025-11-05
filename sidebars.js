/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'شروع سریع',
      items: [
        'getting-started/quickstart',
        'getting-started/authentication',
        'getting-started/your-first-request',
      ],
    },
    {
      type: 'category',
      label: 'مرجع API',
      items: [
        'api-reference/overview',
        'api-reference/models',
        'api-reference/completions',
        'api-reference/chat',
        'api-reference/embeddings',
        'api-reference/images',
      ],
    },
    {
      type: 'category',
      label: 'راهنماها',
      items: [
        'guides/prompt-engineering',
        'guides/error-handling',
        'guides/rate-limits',
        'guides/best-practices',
      ],
    },
    {
      type: 'category',
      label: 'SDK ها',
      items: [
        'sdks/python',
        'sdks/javascript',
        'sdks/curl',
      ],
    },
    'examples',
    'faq',
  ],
};

module.exports = sidebars;

