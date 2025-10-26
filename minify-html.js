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

console.log("🚀 Iniciando minificación HTML agresiva...");
console.log(`📁 Archivos encontrados: ${htmlFiles.length}`);

(async () => {
  for (const file of htmlFiles) {
    try {
      console.log(`🔧 Procesando: ${file}`);

      const html = fs.readFileSync(file, "utf8");

      // Pre-procesamiento: eliminar comentarios filepath manualmente
      const cleanedHtml = html
        .replace(/<!-- filepath:.*?-->/g, "") // Eliminar comentarios filepath
        .replace(/\/\/ filepath:.*$/gm, ""); // Eliminar líneas filepath

      const minified = await minify(cleanedHtml, {
        // ELIMINACIÓN DE COMENTARIOS
        removeComments: true, // ✅ Eliminar comentarios HTML
        removeCommentsFromCDATA: true, // ✅ Eliminar comentarios de CDATA
        removeCDATASectionsFromCDATA: true, // ✅ Eliminar secciones CDATA
        processConditionalComments: true, // ✅ Procesar comentarios condicionales

        // ESPACIOS EN BLANCO
        collapseWhitespace: true, // ✅ Colapsar espacios
        conservativeCollapse: false, // ✅ Colapso no conservativo
        preserveLineBreaks: false, // ✅ No preservar saltos de línea
        trimCustomFragments: true, // ✅ Recortar fragmentos personalizados

        // ATRIBUTOS
        removeRedundantAttributes: true, // ✅ Eliminar atributos redundantes
        removeEmptyAttributes: true, // ✅ Eliminar atributos vacíos
        removeStyleLinkTypeAttributes: true, // ✅ Eliminar type="text/css"
        removeScriptTypeAttributes: true, // ✅ Eliminar type="text/javascript"
        collapseBooleanAttributes: true, // ✅ Colapsar atributos booleanos

        // ETIQUETAS
        useShortDoctype: true, // ✅ Usar <!DOCTYPE html>
        removeOptionalTags: false, // ❌ No eliminar etiquetas opcionales (para compatibilidad)
        removeEmptyElements: false, // ❌ No eliminar elementos vacíos (puede romper funcionalidad)

        // MINIFICACIÓN DE CONTENIDO
        minifyJS: true, // ✅ Minificar JavaScript inline
        minifyCSS: true, // ✅ Minificar CSS inline
        minifyURLs: true, // ✅ Minificar URLs

        // CONFIGURACIONES ADICIONALES
        quoteCharacter: '"', // ✅ Usar comillas dobles
        keepClosingSlash: true, // ✅ Mantener barras de cierre
        caseSensitive: false, // ✅ No sensible a mayúsculas
        preventAttributesEscaping: false, // ✅ Permitir escape de atributos

        // PROCESAMIENTO ESPECÍFICO
        processScripts: [
          // ✅ Procesar scripts específicos
          "text/html",
          "text/template",
        ],

        // CONFIGURACIÓN TERSER para JS
        terserOptions: {
          compress: {
            drop_console: true, // ✅ Eliminar console.log
            drop_debugger: true, // ✅ Eliminar debugger
          },
          format: {
            comments: false, // ✅ Eliminar comentarios JS
          },
        },
      });

      fs.writeFileSync(file, minified, "utf8");
      console.log(`✅ Minificado: ${file}`);

      // Estadísticas de compresión
      const originalSize = html.length;
      const minifiedSize = minified.length;
      const savings = (
        ((originalSize - minifiedSize) / originalSize) *
        100
      ).toFixed(1);
      console.log(
        `   📊 ${originalSize} → ${minifiedSize} bytes (${savings}% reducido)`
      );
    } catch (error) {
      console.error(`❌ Error minificando ${file}:`, error.message);
    }
  }

  console.log("✅ Minificación HTML completada!");
})().catch((error) => {
  console.error("❌ Error durante la minificación:", error);
  process.exit(1);
});
