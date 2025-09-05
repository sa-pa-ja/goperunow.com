npm run build

npm i -D html-minifier-terser

npm run postbuild

# or
npm run build && npm run postbuild

npx tailwindcss -c tailwind.config.js -o ./src/css/output.css --minify

# or

# "scripts": {
#   "build:css": "npx tailwindcss -c tailwind.config.js -o ./src/css/output.css --minify"
# }

npm run build:css