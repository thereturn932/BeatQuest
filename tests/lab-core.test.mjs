import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const src=await readFile(new URL('../lab-core.js',import.meta.url),'utf8');
const {skills,task,expected,check,fresh,record}=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'));
let count=0;
function verify(condition,description){assert.ok(condition,description);count++}
for(const skill of skills)for(let i=0;i<24;i++){const q=task(skill,i),e=expected(q);verify(check(q,e).ok,'valid answer '+skill);verify(!check(q,Array.isArray(e)?[]:null).ok,'invalid answer '+skill);if(skill==='chords')verify(e[2]-e[0]===7&&e[1]-e[0]===(q.minor?3:4),'triad intervals')}
const st=fresh(),t=1000;
for(let i=0;i<3;i++){const q=task('chords',i);record(st,q,expected(q),t)}
verify(st.chords.correct.length===3&&!st.chords.reviewed&&st.chords.due===t+86400000,'initial practice');
let q=task('chords',3);record(st,q,expected(q),t+86400000);verify(st.chords.reviewed,'delayed review');
q=task('chords',4);record(st,q,[],t+86400001);verify(!st.chords.reviewed,'failed answer clears review');
console.log(count+' assertions passed');