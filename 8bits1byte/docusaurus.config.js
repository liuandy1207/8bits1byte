export default {
  title: "8bits1byte",
  url: "https://8bits1byte.ca",
  baseUrl: "/",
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