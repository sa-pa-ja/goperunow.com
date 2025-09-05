const fs = require("fs");
const path = require("path");
const { minify } = require("html-minifier-terser");

// Función para obtener todos los archivos HTML de una carpeta y subcarpetas
function getHtmlFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getHtmlFiles(filePath));
    } else if (filePath.endsWith(".html")) {
      results.push(filePath);
    }
  });
  return results;
}

// Carpeta raíz de dist
const distDir = "./dist";

// Obtén todos los archivos HTML en dist y subcarpetas
const htmlFiles = getHtmlFiles(distDir);

(async () => {
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, "utf8");
    const minified = await minify(html, {
      removeComments: true,
      collapseWhitespace: true,
      minifyJS: true,
      minifyCSS: true,
    });
    fs.writeFileSync(file, minified, "utf8");
    console.log(`Minificado: ${file}`);
  }
})();
