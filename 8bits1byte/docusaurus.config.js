export default {
  title: "8bits1byte",
  url: "https://liuandy1207.github.io",
  baseUrl: "/8bits1byte/",
  trailingSlash: false,
  presets: [
    [
      "classic",
      {
        docs: { routeBasePath: "/", sidebarPath: "./sidebars.js" },
        blog: false,
        theme: { customCss: "./src/css/custom.css" },
      },
    ],
  ],
  themes: [
    [
      "@easyops-cn/docusaurus-search-local",
      { hashed: true, indexBlog: false, docsRouteBasePath: "/" },
    ],
  ],
  themeConfig: {
    navbar: {
      title: "8bits1byte",
      items: [{ to: "/tags", label: "Tags", position: "left" }],
    },
  },
};