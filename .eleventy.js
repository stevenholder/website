const moment = require('moment');

module.exports = function(eleventyConfig) {
  // Copy static files
  eleventyConfig.addPassthroughCopy("assets/css");
  eleventyConfig.addPassthroughCopy("assets/fonts");
  eleventyConfig.addPassthroughCopy("assets/icons");

  // Set the template engine
  eleventyConfig.setTemplateFormats(["html", "md", "njk"]);

  // Enable markdown support
  eleventyConfig.setLibrary("md", require("markdown-it")({
    html: true,
    linkify: true,
    typographer: true
  }));

  // Add date filter
  eleventyConfig.addFilter("date", function(date) {
    return moment(date).format("MMMM Do YYYY");
  });

  return {
    dir: {
      input: "content",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    templateFormats: ["html", "md", "njk"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
};