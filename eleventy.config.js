export default function (eleventyConfig) {
  // Files in /public are copied to the site root as-is (robots.txt, _headers, favicon.ico)
  eleventyConfig.addPassthroughCopy({ public: "." });
  // Static folders copied as-is
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/assets");

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
