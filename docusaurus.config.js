// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer').themes.github;
const darkCodeTheme = require('prism-react-renderer').themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'هوش مصنوعی ایران | Ham Iran AI',
  tagline: 'مستندات API برای هوش مصنوعی ایران',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://ham-iran.ir',
  // Set the /<baseUrl>/ pathname under which your site is served
  baseUrl: '/',

  // GitHub pages deployment config.
  organizationName: 'ham-iran',
  projectName: 'docs',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'fa',
    locales: ['fa'],
    localeConfigs: {
      fa: {
        label: 'فارسی',
        direction: 'rtl',
      },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/',
          editUrl: 'https://github.com/ham-iran/docs/tree/main/',
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/hamiran-social-card.jpg',
      navbar: {
        title: 'هوش مصنوعی ایران',
        logo: {
          alt: 'Ham Iran AI Logo',
          src: 'img/242130745.jfif',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'مستندات',
          },
          {
            href: 'https://ham-iran.ir',
            label: 'وب‌سایت',
            position: 'right',
          },
          {
            href: 'https://github.com/ham-iran',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'مستندات',
            items: [
              {
                label: 'شروع سریع',
                to: '/intro',
              },
              {
                label: 'مرجع API',
                to: '/api-reference/overview',
              },
            ],
          },
          {
            title: 'جامعه',
            items: [
              {
                label: 'گیت‌هاب',
                href: 'https://github.com/ham-iran',
              },
              {
                label: 'دعم',
                href: 'https://ham-iran.ir/support',
              },
            ],
          },
          {
            title: 'بیشتر',
            items: [
              {
                label: 'وب‌سایت',
                href: 'https://ham-iran.ir',
              },
              {
                label: 'وبلاگ',
                href: 'https://ham-iran.ir/blog',
              },
            ],
          },
        ],
        copyright: `حق نشر © ${new Date().getFullYear()} هوش مصنوعی ایران. ساخته شده با Docusaurus.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ['bash', 'json', 'python', 'javascript'],
      },
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
    }),
};

module.exports = config;

