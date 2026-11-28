import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';

// Preserve source pixels and wording; fit complete images without cropping.
const groups = {
  'focus-character': { columns: 2, files: ['focus-on/character-artboard-1.webp', 'focus-on/character-artboard-2.webp', 'focus-on/character-artboard-3.webp', 'focus-on/sharing-insight.webp'] },
  'focus-context': { columns: 1, files: ['focus-on/context-gap.webp'] },
  'focus-research': { columns: 1, files: ['focus-on/research.webp', 'focus-on/journey.webp', 'focus-on/requirements.webp'] },
  'x-production': { columns: 2, files: ['blender.webp', 'compositing.webp'] },
  'x-learning': { columns: 1, files: ['technical-report-detail.webp', 'knowledge.webp'] },
  'knitted-system': { columns: 2, files: ['knitted/touchdesigner.webp', 'knitted/system.webp'] },
  'haptics-testing': { columns: 2, files: ['stop-motion-haptics/pen-touch.webp', 'stop-motion-haptics/carrot-touch.webp'] },
  'sekisui-studies': { columns: 2, files: ['sekisuihouse/sketch-01.webp', 'sekisuihouse/sketch-02.webp', 'sekisuihouse/sketch-03.webp', 'sekisuihouse/sketch-04.webp', 'sekisuihouse/visual-study.webp'] },
};
const output = 'public/assets/process-plates';
await mkdir(output, { recursive: true });
const sizes = {};
for (const [name, {columns, files}] of Object.entries(groups)) {
  const width = 2600, padding = 48, gap = 40;
  const cellWidth = Math.floor((width - padding * 2 - gap * (columns - 1)) / columns);
  const layers = [];
  let top = padding;
  for (let i = 0; i < files.length; i += columns) {
    const row = files.slice(i, i + columns);
    const span = row.length === 1 ? columns : 1;
    const targetWidth = span * cellWidth + (span - 1) * gap;
    const images = await Promise.all(row.map(async file => {
      const { data, info } = await sharp(`public/assets/${file}`).resize({width:targetWidth}).png().toBuffer({resolveWithObject:true});
      return {data, info};
    }));
    const rowHeight = Math.max(...images.map(image => image.info.height));
    images.forEach(({data,info}, j) => layers.push({input:data,left:padding+j*(cellWidth+gap),top:top+Math.floor((rowHeight-info.height)/2)}));
    top += rowHeight + gap;
  }
  const height = top-gap+padding;
  await sharp({create:{width,height,channels:3,background:'#f0eef1'}}).composite(layers).webp({quality:96,smartSubsample:true}).toFile(`${output}/${name}.webp`);
  sizes[name] = {width,height};
}
await writeFile('app/project-process-sizes.json', JSON.stringify(sizes,null,2)+'\n');
