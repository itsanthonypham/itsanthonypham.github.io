export default {
  layout: "post.njk",
  tags: "posts_en",
  permalink: ({ page }) => `/en/blog/${page.fileSlug}/`,
};
