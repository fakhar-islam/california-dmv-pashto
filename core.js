(function(root){'use strict';
const VERSION=1;
function shuffle(values,random=Math.random){const out=values.slice();for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function blank(){return {version:VERSION,language:'both',stats:{},bookmarks:[],history:[],session:null};}
function makeSession(ids,mode,bank,minutes=0){return {mode,ids:ids.slice(),orders:Object.fromEntries(ids.map(id=>[id,shuffle(bank.find(q=>q.id===id).choices.map((_,i)=>i))])),answers:{},index:0,started:Date.now(),deadline:minutes?Date.now()+minutes*60000:null,finished:false,recorded:false};}
function score(s,bank){const right=s.ids.filter(id=>s.answers[id]===bank.find(q=>q.id===id).answer).length;const answered=s.ids.filter(id=>Number.isInteger(s.answers[id])).length;return {right,answered,total:s.ids.length,percent:Math.round(100*right/s.ids.length)};}
function recordAnswer(state,id,answer,bank){const q=bank.find(q=>q.id===id);const old=state.stats[id]||{attempts:0,correct:0,streak:0};const right=q.answer===answer;state.stats[id]={attempts:old.attempts+1,correct:old.correct+(right?1:0),streak:right?old.streak+1:0,lastCorrect:right};}
function validState(s,bank){
 if(!s||s.version!==VERSION||!['en','ps','both'].includes(s.language)||!s.stats||typeof s.stats!=='object'||Array.isArray(s.stats)||!Array.isArray(s.bookmarks)||!Array.isArray(s.history)||s.history.length>10000)return false;
 const ids=new Set(bank.map(q=>q.id));
 for(const [id,v] of Object.entries(s.stats)){if(!ids.has(id)||!v||![v.attempts,v.correct,v.streak].every(x=>Number.isSafeInteger(x)&&x>=0&&x<=10000000)||v.correct>v.attempts||v.streak>v.correct||typeof v.lastCorrect!=='boolean')return false;}
 if(s.bookmarks.some(x=>!ids.has(x))||new Set(s.bookmarks).size!==s.bookmarks.length)return false;
 for(const h of s.history){if(!h||!['practice','exam'].includes(h.mode)||!Number.isFinite(h.date)||!Number.isInteger(h.right)||!Number.isInteger(h.total)||h.total<1||h.total>bank.length||h.right<0||h.right>h.total)return false;}
 const t=s.session;if(!t)return t===null;
 if(!['practice','exam'].includes(t.mode)||!Array.isArray(t.ids)||!t.ids.length||t.ids.some(id=>!ids.has(id))||new Set(t.ids).size!==t.ids.length||!Number.isInteger(t.index)||t.index<0||t.index>=t.ids.length||!t.orders||!t.answers||!Number.isFinite(t.started)||!(t.deadline===null||Number.isFinite(t.deadline))||typeof t.finished!=='boolean'||typeof t.recorded!=='boolean')return false;
 for(const id of t.ids){const q=bank.find(q=>q.id===id),o=t.orders[id];if(!Array.isArray(o)||o.length!==q.choices.length||new Set(o).size!==o.length||o.some(n=>!Number.isInteger(n)||n<0||n>=q.choices.length))return false;}
 for(const [id,a] of Object.entries(t.answers)){if(!t.ids.includes(id)||!Number.isInteger(a)||a<0||a>=bank.find(q=>q.id===id).choices.length)return false;}
 return true;
}
const api={VERSION,shuffle,blank,makeSession,score,recordAnswer,validState};if(typeof module==='object'&&module.exports)module.exports=api;else root.DMV=api;
})(typeof globalThis!=='undefined'?globalThis:this);
