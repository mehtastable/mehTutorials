# just-bash

`just-bash.js` is [just-bash](https://www.npmjs.com/package/just-bash) 3.6.5 (Apache-2.0, see LICENSE), a Bash simulator written in TypeScript, bundled for the browser. To update it:

```bash
npm i just-bash esbuild
echo 'export { Bash } from "just-bash/browser";' > entry.js
echo 'const no = () => { throw new Error("gzip is not available in the browser"); }; export const gunzipSync = no, gzipSync = no, constants = {}; export default {};' > zlib.js
npx esbuild entry.js --bundle --minify --format=iife --global-name=JustBash --platform=browser --legal-comments=eof --alias:node:zlib=./zlib.js --outfile=just-bash.js
```
