// Static React rendering is intentional: the original site has shared DOM-based
// behavior, not a client React router. Do not hydrate and overwrite that state.
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
const manifest=JSON.parse(fs.readFileSync('src/recovered/manifest.json','utf8'));
const inventory=JSON.parse(fs.readFileSync('recovery/original/inventory.json','utf8'));
const read=p=>fs.readFileSync(p,'utf8');
const write=(p,s)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)};
const prefix='<template data-recovered-fragment="">', suffix='</template>';
fs.rmSync('site',{recursive:true,force:true});
const replacements=[];
for(const row of inventory){
  if(!row.archive_path?.startsWith('assets/'))continue;
  const relative=row.archive_path.slice(7), target='site/public/production-assets/'+relative;
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync('recovery/original/'+row.archive_path,target);
  replacements.push([row.url,'/production-assets/'+relative]);
}
replacements.sort((a,b)=>b[0].length-a[0].length);
for(const page of manifest.pages){
  const module=await import(pathToFileURL(path.resolve(page.module)).href);
  let html=read(page.template);
  for(const slot of page.slots){
    let value;
    if(slot.type==='component'){
      const output=renderToStaticMarkup(createElement(module.components[slot.marker]));
      if(!output.startsWith(prefix)||!output.endsWith(suffix))throw Error('React fragment wrapper changed');
      value=output.slice(prefix.length,-suffix.length);
    }else if(slot.type==='behavior')value=slot.files.map(read).join('');
    else value=read(slot.file);
    if(html.split(slot.marker).length!==2)throw Error('Invalid slot '+slot.marker);
    html=html.replace(slot.marker,()=>value);
  }
  // Strict equality before localization, including SVG, CSS, script, and whitespace.
  if(html!==read(page.original))throw Error('Byte-level reconstruction mismatch: '+page.route);
  for(const [url,local] of replacements)html=html.split(url).join(local);
  const dest=page.route==='/'?'site/index.html':'site/'+page.route.slice(1)+'/index.html';
  write(dest,html);
  console.log('Exact source assembly verified:',page.route);
}
