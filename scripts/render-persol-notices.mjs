// Re-typeset only the six verified source notifications, including source typos.
import sharp from 'sharp';
import {writeFile,mkdir} from 'node:fs/promises';
const out='public/assets/persol/plates/source';await mkdir(out,{recursive:true});
const notices=[
 ['接続ができました','Mika との接続が成功しました。ステップに沿って進めてください。',false],
 ['マイクのテスト成功が成功しました','マイクが正常に動作しています。次のステップに進んでください。',false],
 ['接続テストが完了しました','Mikaとの対話環境が確認できました。面談シナリオに進んでください。',false],
 ['アップロードされませんでした','アップロードが完了しませんでした。接続状態を確認し、再度お試しください。',true],
 ['面談シナリオが中断されました','シナリオ接続が中断されました。接続状況をご確認ください。',true],
 ['Mikaとの接続が中断されました','Mikaとの接続が中断されました。もう一度接続をお試しください。',true],
];
function wrap(s){let lines=[''],length=0;for(const c of s){const w=/[\x00-\x7f]/.test(c)?.5:1;if(length+w>36){lines.push('');length=0;}lines[lines.length-1]+=c;length+=w;}return lines;}
for(const [i,[title,body,error]] of notices.entries()){
 const color=error?'#f20c0c':'#32b777';
 const icon=error?'<circle cx="20" cy="29" r="6"/><path d="m16 25 8 8"/>':'<path d="M26 29a6 6 0 1 1-3-5M17 28l3 3 7-7"/>';
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1304" height="296" viewBox="0 0 326 74"><rect width="326" height="74" rx="11" fill="white"/><g fill="none" stroke="${color}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">${icon}</g><path d="m304 15 6 6m0-6-6 6" fill="none" stroke="#b2b2b2" stroke-width=".6"/><g font-family="Hiragino Sans,Noto Sans CJK JP,sans-serif"><text x="34" y="33" font-size="12.2" font-weight="700" fill="${color}">${title}</text><text x="16" y="49" font-size="8" fill="#a5a5a5">${wrap(body).map((line,j)=>`<tspan x="16" dy="${j?9:0}">${line}</tspan>`).join('')}</text></g></svg>`;
 await writeFile(`${out}/notice-${i+1}.svg`,svg);
 await sharp(Buffer.from(svg)).webp({lossless:true}).toFile(`${out}/notice-${i+1}.webp`);
}
