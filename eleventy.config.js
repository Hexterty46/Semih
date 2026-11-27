import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  (eleventyConfig.addPassthroughCopy("bundle.css"),
    eleventyConfig.addPassthroughCopy("styleguide.css"),
    eleventyConfig.addPassthroughCopy("src/js"),
    eleventyConfig.addPassthroughCopy("bundle.js"),
    eleventyConfig.addPassthroughCopy("assets"),
    (eleventyConfig.addPlugin(eleventyImageTransformPlugin),
    {
      formats: ["avif", "webp", "jpeg", "png"],

      htmlOptions: {
        imgAttributes: {
          loading: "lazy",
          decoding: "async",
        },
      },
    }))
  return {
    dir: {
      input: ".",
      output: "_site",
    },
  }
}
