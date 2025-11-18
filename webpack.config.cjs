// ===================================
// WEBPACK CONFIG - SOLO FRONTEND
// Archivo: webpack.config.cjs
// ===================================

const path = require("path");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const SitemapPlugin = require("sitemap-webpack-plugin").default;
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const TerserPlugin = require("terser-webpack-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const Dotenv = require("dotenv-webpack");

const pages = [
  {
    template: "./src/index.html",
    filename: "index.html",
    title: "Go Peru Now – Horseback Adventures",
    description: "Discover authentic horseback riding tours in Peru.",
    keywords: "horseback, Peru, tours, adventure",
    canonical: "https://goperunow.com/",
    og_title: "Go Peru Now – Horseback Adventures",
    og_description: "Experience the Andes on horseback.",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Go Peru Now – Horseback Adventures","description":"Discover authentic horseback riding tours in Peru.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/about-us/about-us.html",
    filename: "components/about-us/about-us.html",
    title: "About Us – Go Peru Now",
    description: "Learn about Go Peru Now and our team.",
    keywords: "about us, Go Peru Now, horseback, Peru",
    canonical: "https://goperunow.com/about-us",
    og_title: "About Us – Go Peru Now",
    og_description: "Meet the Go Peru Now team and our story.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Go Peru Now","description":"Learn about Go Peru Now and our team.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/book-now/book-now.html",
    filename: "components/book-now/book-now.html",
    title: "Book Now – Go Peru Now",
    description: "Book your horseback adventure in Peru now.",
    keywords: "book now, horseback, Peru, tours",
    canonical: "https://goperunow.com/book-now",
    og_title: "Book Now – Go Peru Now",
    og_description: "Reserve your horseback tour in Peru.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Reservation","name":"Book Now – Go Peru Now","description":"Book your horseback adventure in Peru now.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/contact-us/contact-us.html",
    filename: "components/contact-us/contact-us.html",
    title: "Contact Us – Go Peru Now",
    description: "Contact Go Peru Now for questions or support.",
    keywords: "contact, Go Peru Now, horseback, Peru",
    canonical: "https://goperunow.com/contact-us",
    og_title: "Contact Us – Go Peru Now",
    og_description: "Get in touch with Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"ContactPage","name":"Contact Us – Go Peru Now","description":"Contact Go Peru Now for questions or support.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/faq/faq.html",
    filename: "components/faq/faq.html",
    title: "FAQ – Go Peru Now",
    description:
      "Frequently asked questions about Go Peru Now horseback tours.",
    keywords: "faq, questions, horseback, Peru, tours",
    canonical: "https://goperunow.com/faq",
    og_title: "FAQ – Go Peru Now",
    og_description: "Answers to common questions about our horseback tours.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","name":"FAQ – Go Peru Now","description":"Frequently asked questions about Go Peru Now horseback tours.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template:
      "./src/components/horsesback-experiences/horsesback-experiences.html",
    filename: "components/horsesback-experiences/horsesback-experiences.html",
    title: "Horseback Experiences – Go Peru Now",
    description: "Explore unique horseback riding experiences in Peru.",
    keywords: "horseback, experiences, Peru, adventure",
    canonical: "https://goperunow.com/horsesback-experiences",
    og_title: "Horseback Experiences – Go Peru Now",
    og_description: "Discover our horseback riding experiences.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Horseback Experiences – Go Peru Now","description":"Explore unique horseback riding experiences in Peru.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/our-tours/3-hours/3-hours.html",
    filename: "components/our-tours/3-hours/3-hours.html",
    title: "3 Hours Tour – Go Peru Now",
    description: "Enjoy a 3-hour horseback tour in Cusco.",
    keywords: "3 hours, horseback, Cusco, Peru",
    canonical: "https://goperunow.com/our-tours/3-hours",
    og_title: "3 Hours Tour – Go Peru Now",
    og_description: "Experience a 3-hour horseback adventure.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"3 Hours Tour – Go Peru Now","description":"Enjoy a 3-hour horseback tour in Cusco.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/our-tours/4-hours/4-hours.html",
    filename: "components/our-tours/4-hours/4-hours.html",
    title: "4 Hours Tour – Go Peru Now",
    description: "Enjoy a 4-hour horseback tour in Peru.",
    keywords: "4 hours, horseback, Peru",
    canonical: "https://goperunow.com/our-tours/4-hours",
    og_title: "4 Hours Tour – Go Peru Now",
    og_description: "Experience a 4-hour horseback adventure.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"4 Hours Tour – Go Peru Now","description":"Enjoy a 4-hour horseback tour in Peru.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/our-tours/apu-katunki/apu-katunki.html",
    filename: "components/our-tours/apu-katunki/apu-katunki.html",
    title: "Apu Katunki Tour – Go Peru Now",
    description: "Horseback riding tour to Apu Katunki.",
    keywords: "Apu Katunki, horseback, Peru",
    canonical: "https://goperunow.com/our-tours/apu-katunki",
    og_title: "Apu Katunki Tour – Go Peru Now",
    og_description: "Ride to Apu Katunki with Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Apu Katunki Tour – Go Peru Now","description":"Horseback riding tour to Apu Katunki.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/our-tours/half-day/half-day.html",
    filename: "components/our-tours/half-day/half-day.html",
    title: "Half Day Tour – Go Peru Now",
    description: "Enjoy a half-day horseback tour in Peru.",
    keywords: "half day, horseback, Peru",
    canonical: "https://goperunow.com/our-tours/half-day",
    og_title: "Half Day Tour – Go Peru Now",
    og_description: "Experience a half-day horseback adventure.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Half Day Tour – Go Peru Now","description":"Enjoy a half-day horseback tour in Peru.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/our-tours/huchuy-qosqo/huchuy-qosqo.html",
    filename: "components/our-tours/huchuy-qosqo/huchuy-qosqo.html",
    title: "Huchuy Qosqo Tour – Go Peru Now",
    description: "Horseback riding tour to Huchuy Qosqo.",
    keywords: "Huchuy Qosqo, horseback, Peru",
    canonical: "https://goperunow.com/our-tours/huchuy-qosqo",
    og_title: "Huchuy Qosqo Tour – Go Peru Now",
    og_description: "Ride to Huchuy Qosqo with Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Huchuy Qosqo Tour – Go Peru Now","description":"Horseback riding tour to Huchuy Qosqo.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template:
      "./src/components/our-tours/yanaqocha-qeullaqocha/yanaqocha-qeullaqocha.html",
    filename:
      "components/our-tours/yanaqocha-qeullaqocha/yanaqocha-qeullaqocha.html",
    title: "Yanaqocha & Qeullaqocha Tour – Go Peru Now",
    description: "Horseback riding tour to Yanaqocha & Qeullaqocha.",
    keywords: "Yanaqocha, Qeullaqocha, horseback, Peru",
    canonical: "https://goperunow.com/our-tours/yanaqocha-qeullaqocha",
    og_title: "Yanaqocha & Qeullaqocha Tour – Go Peru Now",
    og_description: "Ride to Yanaqocha & Qeullaqocha with Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Yanaqocha & Qeullaqocha Tour – Go Peru Now","description":"Horseback riding tour to Yanaqocha & Qeullaqocha.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template:
      "./src/components/partnerships-and-community/partnerships-and-community.html",
    filename:
      "components/partnerships-and-community/partnerships-and-community.html",
    title: "Partnerships & Community – Go Peru Now",
    description: "Learn about our partnerships and community projects.",
    keywords: "partnerships, community, Go Peru Now, Peru",
    canonical: "https://goperunow.com/partnerships-and-community",
    og_title: "Partnerships & Community – Go Peru Now",
    og_description: "Discover our community involvement.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Partnerships & Community – Go Peru Now","description":"Learn about our partnerships and community projects.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template:
      "./src/components/resources-and-policies/resources-and-policies.html",
    filename: "components/resources-and-policies/resources-and-policies.html",
    title: "Resources & Policies – Go Peru Now",
    description: "Read our resources and policies for horseback tours.",
    keywords: "resources, policies, Go Peru Now, Peru",
    canonical: "https://goperunow.com/resources-and-policies",
    og_title: "Resources & Policies – Go Peru Now",
    og_description: "Information about our resources and policies.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Resources & Policies – Go Peru Now","description":"Read our resources and policies for horseback tours.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/safety-and-trust/safety-and-trust.html",
    filename: "components/safety-and-trust/safety-and-trust.html",
    title: "Safety & Trust – Go Peru Now",
    description: "Learn about our safety and trust policies.",
    keywords: "safety, trust, Go Peru Now, Peru",
    canonical: "https://goperunow.com/safety-and-trust",
    og_title: "Safety & Trust – Go Peru Now",
    og_description: "Our commitment to safety and trust.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Safety & Trust – Go Peru Now","description":"Learn about our safety and trust policies.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/special-offers/special-offers.html",
    filename: "components/special-offers/special-offers.html",
    title: "Special Offers – Go Peru Now",
    description: "Check out our special offers for horseback tours.",
    keywords: "special offers, discounts, Go Peru Now, Peru",
    canonical: "https://goperunow.com/special-offers",
    og_title: "Special Offers – Go Peru Now",
    og_description: "Get the best deals on horseback adventures.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Offer","name":"Special Offers – Go Peru Now","description":"Check out our special offers for horseback tours.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/work-with-us/work-with-us.html",
    filename: "components/work-with-us/work-with-us.html",
    title: "Work With Us – Go Peru Now",
    description: "Join the Go Peru Now team.",
    keywords: "work, jobs, Go Peru Now, Peru",
    canonical: "https://goperunow.com/work-with-us",
    og_title: "Work With Us – Go Peru Now",
    og_description: "Explore career opportunities with Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Work With Us – Go Peru Now","description":"Join the Go Peru Now team.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },

  {
    template: "./src/components/us/who-we-are.html",
    filename: "components/us/who-we-are.html",
    title: "Who We Are – Go Peru Now",
    description: "Learn more about Go Peru Now.",
    keywords: "who we are, Go Peru Now, Peru",
    canonical: "https://goperunow.com/us/who-we-are",
    og_title: "Who We Are – Go Peru Now",
    og_description: "Discover the story behind Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Who We Are – Go Peru Now","description":"Learn more about Go Peru Now.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
];

// Generate paths for the sitemap from your pages array
const paths = pages.map((page) => "/" + page.filename);
const isProduction = process.env.NODE_ENV === "production";

module.exports = {
  mode: isProduction ? "production" : "development",
  entry: "./src/index.js",
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        type: "asset/resource",
        generator: {
          filename: "assets/img/[name][ext]",
        },
      },
    ],
  },
  optimization: {
    minimize: isProduction,
    minimizer: [
      new CssMinimizerPlugin({
        minimizerOptions: {
          preset: ["default", { discardComments: { removeAll: true } }],
        },
      }),
      new TerserPlugin({
        terserOptions: {
          compress: {
            drop_console: isProduction,
            drop_debugger: true,
          },
          format: {
            comments: false,
          },
        },
        extractComments: false,
      }),
    ],
  },
  plugins: [
    new Dotenv({
      systemvars: true,
    }),
    ...pages.map(
      (page) =>
        new HtmlWebpackPlugin({
          ...page,
          minify: isProduction
            ? {
                removeComments: true,
                removeCommentsFromCDATA: true,
                removeCDATASectionsFromCDATA: true,
                processConditionalComments: true,
                collapseWhitespace: true,
                conservativeCollapse: false,
                preserveLineBreaks: false,
                trimCustomFragments: true,
                removeRedundantAttributes: true,
                removeEmptyAttributes: true,
                removeStyleLinkTypeAttributes: true,
                removeScriptTypeAttributes: true,
                collapseBooleanAttributes: true,
                useShortDoctype: true,
                removeOptionalTags: false,
                removeEmptyElements: false,
                minifyJS: true,
                minifyCSS: true,
                minifyURLs: true,
                quoteCharacter: '"',
                keepClosingSlash: true,
              }
            : false,
        })
    ),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: "src/css/output.css",
          to: "css/output.css",
          transform: isProduction
            ? (content) => {
                return content
                  .toString()
                  .replace(/\/\*[\s\S]*?\*\//g, "")
                  .replace(/\s+/g, " ")
                  .replace(/\s*{\s*/g, "{")
                  .replace(/\s*}\s*/g, "}")
                  .replace(/\s*;\s*/g, ";")
                  .replace(/\s*:\s*/g, ":")
                  .trim();
              }
            : undefined,
        },
        { from: "src/assets/font", to: "assets/font" },
        { from: "src/assets/img", to: "assets/img" },
      ],
    }),
    new SitemapPlugin({ base: "https://goperunow.com", paths }),
  ],

  // ✅ DEVSERVER SIN PROXY - SOLO FRONTEND
  devServer: {
    static: {
      directory: path.resolve(__dirname, "dist"),
    },
    compress: true,
    port: 3000,
    open: true,
    hot: true,
    historyApiFallback: true, // ✅ Para SPA routing
    // ❌ PROXY REMOVIDO - Sin backend
  },

  devtool: "source-map",

  // ...existing code...
  performance: {
    hints: false, // Disable warnings
    // OR set higher limits:
    // maxEntrypointSize: 512000,
    // maxAssetSize: 512000
  },
  // ...existing code...
};
