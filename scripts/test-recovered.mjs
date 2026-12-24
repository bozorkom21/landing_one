import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {PNG} from 'pngjs';
import pixelmatch from 'pixelmatch';
const root=path.resolve('dist'), manifest=JSON.parse(fs.readFileSync('src/recovered/manifest.json','utf8'));
const output='recovery/browser-test'; fs.mkdirSync(output,{recursive:true});
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.woff2':'font/woff2','.ico':'image/x-icon'};
const server=http.createServer((req,res)=>{
  try{
    let p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
    if(!p.startsWith(root+path.sep)&&p!==root){res.writeHead(403);res.end();return}
    if(fs.statSync(p).isDirectory())p=path.join(p,'index.html');
    res.writeHead(200,{'content-type':mime[path.extname(p)]||'application/octet-stream'});fs.createReadStream(p).pipe(res);
  }catch{res.writeHead(404);res.end('Not found')}
});
await new Promise(r=>server.listen(4173,'127.0.0.1',r));
const browser=await chromium.launch({headless:true});
const results={routes:[],interactions:[],visual:[],errors:[]};
const local='http://127.0.0.1:4173',remote='https://cadence-55bab1.webflow.io';
try{
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  page.on('pageerror',e=>results.errors.push({url:page.url(),message:e.message}));
  for(const p of manifest.pages){
    const response=await page.goto(local+p.route,{waitUntil:'load',timeout:30000});
    assert.equal(response.status(),200,p.route);
    const h1=await page.locator('h1').first().textContent();
    assert.ok(h1?.trim(),p.route+' missing h1');
    results.routes.push({route:p.route,h1,status:200});
  }
  await page.goto(local+'/pricing',{waitUntil:'load'});
  await page.locator('#calcRange').evaluate(el=>{el.value='6';el.dispatchEvent(new Event('input',{bubbles:true}))});
  assert.match(await page.locator('#calcPlan').textContent(),/Business/);
  assert.match(await page.locator('#calcPrice').textContent(),/\$255/);
  await page.locator('.switch button[data-bill="month"]').evaluate(el=>el.click());
  assert.match(await page.locator('#calcPrice').textContent(),/\$319/);
  results.interactions.push('Pricing calculator and billing switch');
  await page.goto(local+'/changelog',{waitUntil:'load'});
  const filter=await page.locator('.chip-f[data-filter]:not([data-filter="all"])').first().getAttribute('data-filter');
  assert.ok(filter);
  await page.locator('.chip-f[data-filter="'+filter+'"]').first().evaluate(el=>el.click());
  assert.ok(await page.locator('.entry').evaluateAll((els,tag)=>els.every(e=>e.classList.contains('is-hidden')!==((e.getAttribute('data-tags')||'').split(' ').includes(tag))),filter));
  results.interactions.push('Changelog category filter');
  await page.goto(local+'/api',{waitUntil:'load'});
  const blocks=page.locator('.code');
  let checked=0;
  for(let i=0;i<await blocks.count();i++){
    const block=blocks.nth(i), buttons=block.locator('.code-top button[data-tab]');
    if(await buttons.count()<2)continue;
    const target=await buttons.nth(1).getAttribute('data-tab');
    await buttons.nth(1).evaluate(el=>el.click());
    assert.ok(await block.locator('pre').evaluateAll((els,t)=>els.every(e=>e.hidden!==(e.getAttribute('data-pane')===t)),target));
    checked++;
  }
  assert.ok(checked>0,'API code tabs not found');
  results.interactions.push('API code tabs');
  await page.goto(local+'/status',{waitUntil:'load'});
  const strips=await page.locator('.uptime').evaluateAll(els=>els.map(e=>e.querySelectorAll('i').length));
  assert.ok(strips.length&&strips.every(n=>n===90),'uptime strips must contain 90 days');
  results.interactions.push('Status 90-day uptime');
  await page.goto(local+'/',{waitUntil:'load'});
  const form=page.locator('form[data-demo]').first(), expected=await form.getAttribute('data-demo');
  assert.ok(expected);
  await form.evaluate(el=>el.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})));
  assert.equal((await form.locator('button').first().textContent()).trim(),expected);
  results.interactions.push('Demo form response (local only, no request sent)');
  await page.close();
  for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
    for(const route of ['/','/pricing']){
      const label=(route==='/'?'home':'pricing')+'-'+viewport.width;
      const p=await browser.newPage({viewport,reducedMotion:'reduce',deviceScaleFactor:1});
      try{
        const imgs=[];
        for(const [name,origin] of [['original',remote],['recovered',local]]){
          await p.goto(origin+route,{waitUntil:'load',timeout:45000});
          await p.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))]));
          await p.waitForTimeout(350);
          const file=output+'/'+label+'-'+name+'.png';
          await p.screenshot({path:file,animations:'disabled'});
          imgs.push(PNG.sync.read(fs.readFileSync(file)));
        }
        const diff=new PNG({width:viewport.width,height:viewport.height});
        const pixels=pixelmatch(imgs[0].data,imgs[1].data,diff.data,viewport.width,viewport.height,{threshold:0.1});
        fs.writeFileSync(output+'/'+label+'-diff.png',PNG.sync.write(diff));
        results.visual.push({route,viewport,differentPixels:pixels,percent:100*pixels/(viewport.width*viewport.height)});
      }catch(e){results.visual.push({route,viewport,error:String(e)})}
      finally{await p.close()}
    }
  }
  results.passed=true;
}catch(e){results.passed=false;results.failure=String(e);throw e}
finally{
  fs.writeFileSync(output+'/results.json',JSON.stringify(results,null,2));
  console.log(JSON.stringify(results,null,2));
  await browser.close();server.close();
}
