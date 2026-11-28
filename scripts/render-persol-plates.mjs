// Source crops plus verified same-text vector notices; no generated text.
import sharp from 'sharp';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const base=resolve('public/assets/persol'),out=resolve(base,'plates');
await mkdir(out,{recursive:true});
const bg='#f0eef1';
const crop=(file,rect,extra={})=>({file,rect,...extra});
const device=[58,798,1514,2216].map(x=>crop('device-check.webp',[x,194,689,490]));
const waiting=[[80,50],[754,50],[674,660],[80,1227]].map(([x,y])=>crop('loading-states.webp',[x,y,582,414]));
const candidates=[[40,23],[667,23],[40,509],[667,509]].map(([x,y])=>crop('interview-states.webp',[x,y,597,424]));
const character=[];
for(const y of [637,890,1143]){
 character.push(crop('agent-directions.webp',[438,y,280,161]));
 character.push(crop('agent-directions.webp',[1020,y,280,161]));
}
for(const rect of [[883,1051,205,86],[1857,1043,220,133],[883,1359,205,86],[1857,1351,220,133]])character.push(crop('agent-ui.webp',rect));
const notices=Array.from({length:6},(_,i)=>crop(`plates/source/notice-${i+1}.svg`));
const groups={
 'character-exploration':character,
 'progress-comparison':[crop('hero-ui/interview-overview.webp',null,{span:2}),...candidates],
 'connection-flow':device,
 'waiting-feedback':[...waiting,...notices],
 'brand-direction':[
  crop('color-rationale.webp',[91,267,1660,1020],{span:2}),
  crop('brand-system.webp',[727,288,486,492]),
  crop('brand-system.webp',[1332,288,486,551]),
  crop('plates/source/naming.webp'),
  crop('plates/source/logo.webp'),
  crop('brand-system.webp',[1938,688,486,237]),
 ],
 'future-concepts':[crop('future-network.webp'),crop('future-career-park.webp')],
};
async function prepare(item){
 let im=sharp(resolve(base,item.file));
 if(item.rect){const [left,top,width,height]=item.rect;im=im.extract({left,top,width,height});}
 // Finish the native-size crop before applying the native-size rounded mask.
 let buffer=await im.png().toBuffer();
 const m=await sharp(buffer).metadata();
 if(item.file==='notifications.webp')buffer=await sharp(buffer).composite([{input:Buffer.from(`<svg width="${m.width}" height="${m.height}"><rect width="${m.width}" height="${m.height}" rx="11" fill="white"/></svg>`),blend:'dest-in'}]).png().toBuffer();
 return {...item,buffer,ratio:m.height/m.width};
}
// Keep the compact composition approved before the enlargement pass.
const layouts={
 'character-exploration':{height:1350,boxes:[
  [64,64,704,405],[64,509,704,405],
  [848,64,704,405],[848,509,704,405],
  [1632,64,704,405],[1632,509,704,405],
  [64,978,520,308],[648,978,520,308],[1232,978,520,308],[1816,978,520,308],
 ]},
 'progress-comparison':{height:932,boxes:[[64,64,1088,804],[1216,64,520,370],[1776,64,520,370],[1216,498,520,370],[1776,498,520,370]]},
 'connection-flow':{height:1720,boxes:device.map((_,i)=>[64+i%2*1168,64+Math.floor(i/2)*820,1104,785])},
 'waiting-feedback':{height:1260,boxes:[...waiting.map((_,i)=>[64+i%2*768,64+Math.floor(i/2)*584,704,501]),...notices.map((_,i)=>[1640,64+i*198,696,156])]},
 'brand-direction':{height:1660,boxes:[[64,64,1440,885],[64,1013,704,571],[808,1013,696,571],[1568,64,768,375],[1568,503,768,375],[1568,942,768,578]]},
 'future-concepts':{height:1510,boxes:[[64,64,1104,1382],[1232,64,1104,1382]]},
};
const sizes={};
for(const [name,items] of Object.entries(groups)){
 const prepared=await Promise.all(items.map(prepare));
 const {height,boxes}=layouts[name];
 const layers=await Promise.all(prepared.map(async(item,i)=>{
  const [left,top,width,h]=boxes[i];
  return {input:await sharp(item.buffer).resize(width,h,{fit:'contain',background:bg}).png().toBuffer(),left,top};
 }));
 await sharp({create:{width:2400,height,channels:3,background:bg}}).composite(layers).webp({quality:98}).toFile(resolve(out,`${name}.webp`));
 sizes[`plates/${name}.webp`]=[2400,height];
 console.log(name,2400,height);
}
await writeFile(resolve('app/persol-v2/persol-plate-sizes.json'),JSON.stringify(sizes,null,2)+'\n');
