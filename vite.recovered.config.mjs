import {defineConfig} from 'vite';
import {resolve} from 'node:path';
import {readFileSync} from 'node:fs';
const pages=JSON.parse(readFileSync('src/recovered/manifest.json','utf8')).pages;
export default defineConfig({
  root:resolve('site'),
  publicDir:resolve('site/public'),
  build:{outDir:resolve('dist'),emptyOutDir:true,rollupOptions:{input:Object.fromEntries(pages.map(p=>[p.name,resolve('site',p.route==='/'?'index.html':p.route.slice(1)+'/index.html')]))}}
});
