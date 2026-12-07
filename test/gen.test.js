const fs = require('fs'), vm = require('vm');
const base = __dirname + '/../js/';
const files = process.argv.slice(2).length ? process.argv.slice(2) : ['util.js', 'questions.js'];
const c = vm.createContext({ console, document: {} });
const src = files.map(f => fs.readFileSync(base + f, 'utf8')).join('\n') + `
let n=0;for(let it=0;it<400;it++){for(const m of [0,1,2,3,4,5,'final']){const qs=buildQuiz(m);for(const q of qs){n++;
 if(q.t=='in'){if(!q.ans||isNaN(q.ans[0])||!q.ans[1])throw new Error('bad ans '+m+q.q);}
 else {if(q.ch.filter(x=>x.ok).length!=1||q.ch.length<2)throw new Error('mc '+q.q)}}}}
console.log('ok',n, JSON.stringify([parseVal('2 1/3'),parseVal('-3^2'),parseVal('(-3)^2'),parseVal('0,8\u0305'),parseVal('82,7\u03052\u0305'),parseVal('1/0'),parseVal('(1/2)^3')]));`;
vm.runInContext(src, c);
