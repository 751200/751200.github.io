// cannot use path alias here because unocss can not resolve it
import { defineConfig } from "./toolkit/themeConfig";

export default defineConfig({
  siteName: "也没想好",
  locale: "zh-CN",
  brand: {
    title: "也没想好",
    subtitle: "没想好写什么",
    logo: "✨",
  },
  sidebar: {
    author: "751200",
    description: "没想好写什么",
    social: {
      github: {
        url: "https://github.com/751200",
        icon: "i-ri-github-fill",
        color: "var(--color-blue)",
      },
    },
  },
  footer: {
    since: 2026,
    icon: {
      name: "sakura rotate",
      color: "var(--primary-color)",
    },
    count: true,
    powered: true,
    icp: {
      enable: false,
      icpnumber: "",
      icpurl: "https://beian.miit.gov.cn/",
    },
  },
  cover: {
    enable: true,
    advancedCarousel: true,
    // 关闭默认固定封面（默认值是 cover-4），否则顶部底图会一直显示 cover-4
    fixedCover: {
      enable: false,
    },
  },
  home: {
    // selectedCategories: [{ name: "redis" }, { name: "Java" }],
    pageSize: 10,
  },
  copyright: {
    license: "CC-BY-NC-SA-4.0",
    show: true,
  },
});
