const data={
'goc':{title:'지상작전사령부 (지작사)',sub:'주요 예하 지휘체계',groups:[['군단','1군단 · 2군단 · 3군단 · 5군단 · 7군단'],['직할사단','36사단 — 원주 · 작전통제 2군단'],['직할사단','55사단 — 용인 · 평시 작전통제 수도군단'],['표시 원칙','지리권역과 지휘체계를 분리하여 표현']] },
'1c':{title:'1군단',sub:'3권역 · 서북부',groups:[['사단','1사단 — 파주 · 9사단 — 고양 · 25사단 — 양주·연천'],['여단','2기갑여단 · 30기갑여단 · 1포병여단 · 1공병여단 · 1군수지원여단']]},
'2c':{title:'2군단',sub:'1권역 · 동부',groups:[['사단','7사단 — 화천 · 15사단 — 화천·춘천'],['여단','2포병여단 · 2공병여단 · 3기갑여단 · 2군수지원여단']]},
'3c':{title:'3군단',sub:'1권역 · 동부',groups:[['사단','12사단 — 인제 · 21사단 — 양구 · 22사단 — 고성'],['여단/기관','20기갑여단 · 102기갑여단 · 23경비여단 · 3포병여단 · 3공병여단 · 3군수지원여단 · KCTC · 산악여단']]},
'5c':{title:'5군단',sub:'3권역 · 서북부',groups:[['사단','3사단 — 철원 · 5사단 — 연천·철원 · 6사단 — 철원·포천'],['여단','1기갑여단 · 5기갑여단 · 5포병여단 · 5공병여단 · 5군수지원여단']]},
'7c':{title:'7군단 / 7기동군단',sub:'다권역 분산',groups:[['사단','수기사 — 가평 · 2신속대응사단 — 양평·여주 · 8기동사단 — 양주·포천 · 11기동사단 — 홍천'],['여단','7포병여단 · 7공병여단'],['핵심','11기동사단은 지리적으로 1권역이지만 7군단 예하']] },
'suda':{title:'수도방위사령부 (수방사)',sub:'4권역 · 재경',groups:[['사단','52사단 — 서울·광명 · 56사단 — 서울 강북권']]},
'capital':{title:'수도군단',sub:'5권역 · 수도권·서남부',groups:[['사단','17사단 — 인천 · 51사단 — 화성'],['주요부대','수도포병여단 · 10항공단 · 10방공단 · 100정보통신단 · 1175공병단 · 700특공연대 · 800군사경찰단 · 10화생방대대 · 140정보대대']]},
'mobil':{title:'동원전력사령부',sub:'주요 동원전력',groups:[['동원사단','60사단 — 고양 · 66사단 — 가평 · 72사단 — 양주 · 73사단 — 남양주 · 75사단 — 남양주'],['동원지원단','31 · 32 · 35 · 37 · 50 · 51 · 52 · 53 · 55 · 56 동원지원단']]}
};
const markers=[...document.querySelectorAll('.marker')];
function focus(key){document.querySelector('[data-key=\"all\"]').classList.remove('active');document.querySelector('#dim').style.opacity=1;markers.forEach(m=>m.classList.toggle('show',m.dataset.key===key));const d=data[key];document.querySelector('#title').textContent=d.title;document.querySelector('#sub').textContent=d.sub;document.querySelector('#content').innerHTML=d.groups.map(g=>`<div class="group"><h3>${g[0]}</h3><div>${g[1]}</div></div>`).join('');document.querySelector('#panel').classList.add('open')}
function resetMap(){document.querySelector('[data-key=\"all\"]').classList.add('active');document.querySelector('#dim').style.opacity=0;markers.forEach(m=>m.classList.remove('show'));closePanel()}
function closePanel(){document.querySelector('#panel').classList.remove('open')}

document.getElementById('closePanelBtn')?.addEventListener('click', closePanel);

const navs=[...document.querySelectorAll('.navbtn')];
navs.forEach(n=>n.addEventListener('click',e=>{const k=n.dataset.key;if(k==='all'){resetMap();}else{focus(k);}}));
function syncNav(key){navs.forEach(n=>n.classList.toggle('active',n.dataset.key===key));}
const oldFocus=focus; focus=function(key){syncNav(key); oldFocus(key);};
