// Run with node tests/chords.cjs. No browser storage or sync account required.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/../ear/index.html','utf8');
const api=vm.runInNewContext([
 src.match(/^const L=.*$/m)[0],
 src.slice(src.indexOf('const scales='),src.indexOf('function chordHome(')),
 '({deck,notes,right,summaryC,missed,chords})'
].join('\n'),{get:()=>null});
const {deck,notes,right,summaryC,missed,chords}=api;
const keyboard=['C B♯','D♭ C♯','D','E♭ D♯','E F♭','F E♯','G♭ F♯','G','A♭ G♯','A','B♭ A♯','B C♭'];
const key=n=>keyboard.findIndex(k=>k.split(' ').includes(n));
assert.equal(deck.length,72);
assert.equal(new Set(notes).size,21);
for(const [id,q] of deck.entries()){
 const distance=q.i===1?(q.kind==='小七'?3:4):(q.kind==='大七'?11:10);
 const target=(key(q.tones[0])+distance)%12;
 assert.equal(key(q.answer),target);
 for(const a of [...notes,'?'])assert.equal(right({id,a}),key(a)===target,q.symbol+' '+q.degree+' '+a);
}
const log=[{id:62,a:'G♭',ms:5100},{id:70,a:'E♭',ms:10742500}];
assert.equal(deck[62].symbol,'D7');
assert.equal(deck[70].symbol,'Bmaj7');
chords['c1-1']={t:1,log};
assert.equal(missed().length,0);
assert.equal(summaryC(log),'2/2 · 答对用时中位数 5.1 秒');
console.log('PASS: 72 questions × 21 spellings, skips, history, review and timing');
