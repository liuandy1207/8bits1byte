export default {
  title: '8bits1byte',
  url: 'https://YOUR_USERNAME.github.io',
  baseUrl: '/8bits1byte/',
  trailingSlash: false,
  presets: [
    ['classic', {
      docs: { routeBasePath: '/', sidebarPath: './sidebars.js' },
      blog: false,
    }],
  ],
  themes: [
    ['@easyops-cn/docusaurus-search-local',
     { hashed: true, indexBlog: false, docsRouteBasePath: '/' }],
  ],
  themeConfig: {
    navbar: {
      title: '8bits1byte',
      items: [{ to: '/tags', label: 'Tags', position: 'left' }],
    },
  },
};