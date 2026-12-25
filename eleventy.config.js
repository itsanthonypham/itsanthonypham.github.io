export default function (config) {
  config.addPassthroughCopy("src/assets");

  config.addFilter("date", (value, lang) =>
    new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : "en-GB", {
      day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
    }).format(value));

  config.addFilter("isoDate", (value) => value.toISOString().slice(0, 10));

  config.addFilter("newest", (posts = [], count) => {
    const sorted = [...posts].reverse();
    return count ? sorted.slice(0, count) : sorted;
  });

  // Cùng một trang ở ngôn ngữ kia; bài chưa có bản dịch thì về danh sách bài viết.
  config.addFilter("otherLang", (url, lang, all) => {
    const other = lang === "vi" ? "/en" + url : url.replace(/^\/en/, "");
    if (all.some((page) => page.url === other)) return other;
    const home = lang === "vi" ? "/en/" : "/";
    return url.includes("/blog/") ? home + "blog/" : home;
  });

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
