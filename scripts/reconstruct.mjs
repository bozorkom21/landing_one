// Recover exact document ranges from the archived Webflow HTML.
// No guessed JSX, chart values, CSS or event handlers.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {parse} from 'parse5';
const base='recovery/original', out='src/recovered';
const hash=s=>crypto.createHash('sha256').update(s).digest('hex').slice(0,12);
const write=(p,s)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)};
const pascal=s=>s.split(/[^a-z0-9]+/i).filter(Boolean).map(x=>x[0].toUpperCase()+x.slice(1)).join('')||'Section';
const attrs=n=>Object.fromEntries((n.attrs||[]).map(a=>[a.name,a.value]));
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(text).join(' ');
const find=(n,p)=>p(n)?n:(n.childNodes||[]).map(x=>find(x,p)).find(Boolean);
const rel=(from,to)=>{const r=path.relative(path.dirname(from),to).replaceAll('\\','/');return r.startsWith('.')?r:'./'+r};
fs.rmSync(out,{recursive:true,force:true});
write(out+'/runtime/RawFragment.mjs', "import {createElement} from 'react';\n// Exact markup adapter: original DOM-driven behaviors require unchanged markup.\nexport default function RawFragment({html}) { return createElement('template', {'data-recovered-fragment':'' , dangerouslySetInnerHTML:{__html:html}}); }\n");
const components=new Map(), pages=[], styles=new Map(), behaviors=new Map(), routeMap={};
function sectionModule(markup, name, group){
  const key=hash(markup);
  if(components.has(key))return components.get(key);
  const stem=out+'/components/'+group+'/'+name+'-'+key;
  write(stem+'.html',markup);
  write(stem+'.mjs',"import {createElement} from 'react';\nimport {readFileSync} from 'node:fs';\nimport RawFragment from "+JSON.stringify(rel(stem+'.mjs',out+'/runtime/RawFragment.mjs'))+";\nexport default function "+name.replace(/^[0-9]/,'Section$&')+"(){return createElement(RawFragment,{html:readFileSync(new URL("+JSON.stringify('./'+path.basename(stem)+'.html')+",import.meta.url),'utf8')});}\n");
  const record={name,component:stem+'.mjs',markup:stem+'.html',hash:key};components.set(key,record);return record;
}
function splitBehavior(code){
  const key=hash(code);if(behaviors.has(key))return behaviors.get(key);
  const names=['scroll-reveal','ui-mockups','sticky-navigation','docs-toc','product-tour','scroll-loop','counters','retention-grid','live-ingest','pricing-calculator','changelog-filter','code-tabs','status-uptime','demo-forms'];
  const matches=[...code.matchAll(/\/\*\s*=+\s*\n\s*(?:(\d+)\s*·|boot\s*\/\s*relayout)/g)];
  const dir=out+'/behaviors/'+key, parts=[];
  const boundaries=[0,...matches.map(m=>m.index).filter(i=>i>0),code.length];
  for(let i=0;i<boundaries.length-1;i++){
    const start=boundaries[i], end=boundaries[i+1], match=matches.find(m=>m.index===start), num=Number(match?.[1]);
    const name=match?(num?names[num-1]||'block-'+num:'boot-relayout'):'shared-context';
    const file=dir+'/'+String(i).padStart(2,'0')+'-'+name+'.js.part';
    write(file,code.slice(start,end));parts.push(file);
  }
  behaviors.set(key,parts);return parts;
}
for(const file of fs.readdirSync(base+'/pages').filter(f=>f.endsWith('.html')).sort()){
  const html=fs.readFileSync(base+'/pages/'+file,'utf8'), slug=file.slice(0,-5), route=slug==='index'?'/':'/'+slug, name=slug==='index'?'Home':pascal(slug), dir=out+'/pages/'+name;
  const ast=parse(html,{sourceCodeLocationInfo:true}), ranges=[];
  function walk(n){
    const loc=n.sourceCodeLocation,a=attrs(n),tag=n.tagName;
    if(loc&&tag==='style'&&loc.startTag&&loc.endTag){
      const code=html.slice(loc.startTag.endOffset,loc.endTag.startOffset), key=hash(code);
      if(!styles.has(key)){const dest=out+'/styles/'+(styles.size===0?'base':'components')+'-'+key+'.css';write(dest,code);styles.set(key,dest)}
      ranges.push({start:loc.startTag.endOffset,end:loc.endTag.startOffset,type:'style',file:styles.get(key)});return;
    }
    if(loc&&tag==='script'&&!a.src&&loc.startTag&&loc.endTag){
      const code=html.slice(loc.startTag.endOffset,loc.endTag.startOffset);
      if(code.includes('Cadence — behaviour for every page'))ranges.push({start:loc.startTag.endOffset,end:loc.endTag.startOffset,type:'behavior',files:splitBehavior(code)});
      else {const dest=out+'/behaviors/bootstrap-'+hash(code)+'.js';write(dest,code);ranges.push({start:loc.startTag.endOffset,end:loc.endTag.startOffset,type:'script',file:dest})}
      return;
    }
    if(loc&&['header','section','footer'].includes(tag)&&loc.endOffset){
      const heading=find(n,x=>['h1','h2'].includes(x.tagName));
      const rawName=tag==='header'?'Header':tag==='footer'?'Footer':a.id||text(heading||{}).trim().split(/\s+/).slice(0,6).join(' ')||a.class||'Section';
      const componentName=pascal(rawName)+'Section';
      const group=tag==='header'||tag==='footer'?'layout':slug==='index'?'home':slug;
      const record=sectionModule(html.slice(loc.startOffset,loc.endOffset),componentName,group);
      ranges.push({start:loc.startOffset,end:loc.endOffset,type:'component',...record});return;
    }
    for(const child of n.childNodes||[])walk(child);
  }
  walk(ast);
  ranges.sort((a,b)=>a.start-b.start);
  let cursor=0, template='', imports=[], entries=[];
  for(let i=0;i<ranges.length;i++){
    const range=ranges[i];if(range.start<cursor)throw Error('Overlapping ranges '+file);
    const marker='<!--RECOVERY_SLOT_'+i+'-->';
    template+=html.slice(cursor,range.start)+marker;cursor=range.end;range.marker=marker;
    if(range.type==='component'){imports.push('import C'+i+' from '+JSON.stringify(rel(dir+'/Page.mjs',range.component))+';');entries.push(JSON.stringify(marker)+': C'+i)}
  }
  template+=html.slice(cursor);
  write(dir+'/document.html',template);
  write(dir+'/Page.mjs',imports.join('\n')+'\nexport const components = {'+entries.join(',')+'};\n');
  pages.push({route,name,original:base+'/pages/'+file,template:dir+'/document.html',module:dir+'/Page.mjs',slots:ranges});
  routeMap[route]=name;
}
write(out+'/manifest.json',JSON.stringify({pages,styles:[...styles.values()],behaviorGroups:[...behaviors.values()],uniqueComponents:[...components.values()],routes:routeMap},null,2));
console.log('Recovered',pages.length,'pages,',components.size,'unique markup components,',styles.size,'style blocks,',behaviors.size,'behavior groups');
