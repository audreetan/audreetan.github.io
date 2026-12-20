'use strict';
const $ = s=>document.querySelector(s);
const main=$('#main'), sheet=$('#sheet'), topbar=$('#top');
const icons={
  learn:'<path d="M12 6c-2-2-5-2.5-10-2v15c5-.5 8 0 10 2 2-2 5-2.5 10-2V4c-5-.5-8 0-10 2Zm0 0v15"/>',
  practice:'<path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  vocabulary:'<path d="M5 19V5a2 2 0 0 1 2-2h12v18H7a2 2 0 0 1 0-4h12M9 13l3-7 3 7m-5-2h4"/>',
  progress:'<path d="M4 20v-6m5.3 6V9m5.4 11V4M20 20V8" stroke-width="2.4"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5" stroke-width="2.2"/>',
  play:'<path d="M6 4.7Q6 2.5 8 3.7L21 11q1.6 1 0 2L8 20.3q-2 1.2-2-1Z" fill="currentColor" stroke="none"/>',
  bolt:'<path d="M13.5 2 3 14h8l-.7 8L21 9h-8Z"/>',
  sound:'<path d="M11 4 5.8 8.5H2.5v7h3.3L11 20ZM15 8a6 6 0 0 1 0 8m3.4-11.2a10.2 10.2 0 0 1 0 14.4"/>',
  save:'<path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4-7 4Z"/>',
  check:'<path d="m4 12 5 5L20 6" stroke-width="2.2"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  search:'<circle cx="10" cy="10" r="6.7"/><path d="m15.5 15.5 5 5"/>',
  test:'<rect x="4" y="4" width="16" height="18" rx="3"/><rect x="8" y="2" width="8" height="5" rx="2" fill="white"/><path d="M8 12h8m-8 4h5"/>',
  write:'<path d="m5 15 12-12q1-1 2 0l2 2q1 1 0 2L9 19l-6 2ZM14 6l4 4"/>',
  question:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.6 2.5Q12 12 12 14m0 3v.1"/>',
  match:'<rect x="2" y="5" width="7" height="14" rx="2"/><rect x="15" y="5" width="7" height="14" rx="2"/><path d="M9 12h6"/>',
  blank:'<path d="M3 6h18M3 12h4m10 0h4M3 18h18"/><rect x="9.5" y="10" width="5" height="4" rx="1"/>',
  settings:'<path d="M3 7h5m4 0h9M3 17h10m4 0h4"/><circle cx="10" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>'
};
const icon=(k,size=18)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const two=n=>String(n).padStart(2,'0');
const tag=u=>'Unit '+two(u.number);
const art=u=>'assets/u'+u.id+'.webp';
const byLevel=()=>course.filter(u=>u.level===state.level);
const listen=(s,cls='')=>`<button class="round listen ${cls}" title="Listen in French" aria-label="Listen to ${esc(s)}" data-do="speak" data-text="${esc(s)}">${icon('sound',cls?21:18)}</button>`;
const button=(act,txt,cls='',attrs='')=>`<button class="${cls}" data-do="${act}" ${attrs}>${txt}</button>`;
const storageKey='parlons.tyee.v1';
let state={level:0,view:'grid',saved:[],stars:[],done:{},last:[0,8,16],history:[],speed:0.85,strict:false};
try{Object.assign(state,JSON.parse(localStorage.getItem(storageKey)||'{}'))}catch{}
let noticeTimer, quiz=null, filter='All units', bankUnit='all', savedOnly=false, term='', tab=0;
const save=()=>{try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{toast('Storage is unavailable. This session will stay in memory.')}};
const toggle=(arr,k)=>arr.includes(k)?arr.splice(arr.indexOf(k),1):arr.push(k);
const meta=['Grades 6–7','Grades 7–8','Grade 8'];
const current=()=>course[state.last[state.level]];
const steps=['Vocabulary','In context','Grammar','Questions'];
const completed=u=>state.done[u.id]||[];
const results=u=>state.history.filter(x=>x.id===u.id);
const best=u=>results(u).filter(x=>x.mode==='test').reduce((a,r)=>Math.max(a,r.score),-1);
const complete=u=>completed(u).length===4&&best(u)>=0;
const started=u=>completed(u).length||results(u).length||state.skills?.[u.id]?.length;
const nav={learn:'Learn',practice:'Practice',vocabulary:'Vocabulary',progress:'Progress'};
const path=()=>location.hash.slice(1).split('/');
function toast(s){
  let box=$('#toast');
  if(sheet.open)sheet.append(box);else document.body.append(box);
  box.textContent=s;box.classList.add('on');clearTimeout(noticeTimer);
  noticeTimer=setTimeout(()=>box.classList.remove('on'),3000);
}
function modal(html,cls=''){
  if(sheet.contains($('#toast')))document.body.append($('#toast'));
  sheet.className=cls;
  sheet.innerHTML=html;
  if(!sheet.open)sheet.showModal();
  sheet.scrollTop=0;
  sheet.querySelector('#sheetTitle')?.focus({preventScroll:true});
}
const closeBtn=()=>button('close',icon('close',21),'round','aria-label="Close"');
function closeSheet(){if(sheet.contains($('#toast')))document.body.append($('#toast'));sheet.close();quiz=null;stopSound()}
function header(page){
  topbar.innerHTML=`<a class="brand" href="#learn"><img src="assets/mark.svg" alt="">Parlons</a>
  <nav aria-label="Main">${Object.entries(nav).map(([id,t])=>`<a href="#${id}" ${id===page?'aria-current="page"':''}>${icon(id)}${t}</a>`).join('')}</nav>
  <div class="account"><div class="pop">${button('menu','<i class="flag"></i>'+levels[state.level]+icon('down',15),'level','aria-expanded="false"')}
  <div class="options courses" hidden>${levels.map((l,i)=>button('level',`<span>${l}<small>${meta[i]}</small></span>${i===state.level?icon('check'):''}`,'',`data-id="${i}"`)).join('')}</div></div>
  <span class="divider"></span>${button('settings','<img src="assets/avatar.svg" alt="">','avatar','aria-label="Study settings" title="Study settings"')}</div>`;
}
function home(){
  const u=current(),filters=['All units','In progress','Completed','Saved'];
  main.innerHTML=`<section class="hero">
    <div class="intro"><div class="overline"><span>${tag(u)}</span><i></i>${u.topic}</div>
    <div class="greeting"><h1 lang="fr" class="${u.title.length>11?'long':''}">${u.title}</h1>${listen(u.title,'pronounce')}</div>
    <p>${u.goal}</p>
    <div class="actions"><a class="btn dark" href="#unit/${u.id}">${icon('play',16)}${completed(u).length===4?'Review lesson':completed(u).length?'Continue lesson':'Start lesson'}</a>
    ${button('quiz',icon('bolt',17)+'Quick quiz','btn light','data-mode="quick"')}</div></div>
  </section>
  <section class="units"><div class="sectionbar"><h2>Course units</h2>
  <div class="tools"><div class="pop">${button('menu',filter+icon('down',16),'filter','aria-expanded="false"')}
  <div class="options" hidden>${filters.map(f=>button('filter',f+(filter===f?icon('check'):''),'',`data-value="${f}"`)).join('')}</div></div>
  <div class="switch">${['grid','list'].map(v=>button('view',icon(v,17),'',`aria-label="${v==='grid'?'Grid':'List'} view" aria-pressed="${state.view===v}" data-value="${v}"`)).join('')}</div></div></div>
  <div class="cards ${state.view}">${byLevel().filter(t=>filter==='All units'||(filter==='Saved'?state.saved.includes(t.id):filter==='Completed'?complete(t):started(t)&&!complete(t))).map(unitCard).join('')||
    `<div class="empty">${filter==='Saved'?'Bookmark a unit to see it here.':filter==='Completed'?'Finish all four lesson sections and a unit test to complete a unit.':'Start a lesson or a quiz to see it here.'}${button('filter','Show all units','btn dark','data-value="All units"')}</div>`}</div></section>`;
}
function unitCard(u){
  const n=completed(u).length;
  return `<article class="card"><a href="#unit/${u.id}">
    <div class="scene"><img src="${art(u)}" alt=""><span>${tag(u)}</span></div>
    <div class="cardcopy"><h3 lang="fr">${u.title}</h3><p>${u.topic}</p>
    <div class="cardmeta">${complete(u)?icon('check',16)+'Completed':icon('vocabulary',16)+u.words.length+' words <i></i> '+icon('learn',16)+n+'/4 sections'}</div></div></a>
    ${bookmark(u.id,false)}</article>`;
}
function bookmark(id,word){
  const saved=(word?state.stars:state.saved).includes(id);
  const title=word?course[+id.split('-')[0]].words[+id.split('-')[1]].fr:course[id].title;
  return button(word?'star':'save',icon('save',17),'round bookmark',`data-id="${id}" aria-label="Save ${esc(title)}" title="${saved?'Remove bookmark':'Save'}" aria-pressed="${saved}"`);
}
function selectUnit(id,all=false){
  return `<label class="select"><select aria-label="Choose unit" id="chooseUnit">${all?'<option value="all">All units</option>':''}${byLevel().map(u=>`<option value="${u.id}" ${u.id==id?'selected':''}>${tag(u)} · ${u.title}</option>`).join('')}</select>${icon('down',16)}</label>`;
}
function wordLine(w){
  return `<div class="word"><span lang="fr">${listen(w.fr)}<strong>${w.fr}</strong></span><span>${w.en}</span>${bookmark(w.key,true)}</div>`;
}
function lesson(u){
  const seen=completed(u);
  if(!path()[2])tab=Math.max(0,steps.findIndex((_,i)=>!seen.includes(i)));
  else tab=Math.min(3,Math.max(0,+path()[2]||0));
  let data;
  if(tab===0)data=`<h2>Listen and repeat</h2><p>Say each expression aloud. Bookmark any words you want to revisit in Vocabulary.</p><div class="words">${u.words.map(wordLine).join('')}</div>`;
  if(tab===1)data=`<h2>In context</h2><p>${u.note}</p>${u.blanks.map(b=>`<div class="example">${listen(b.fr)}<div><strong lang="fr">${b.before}<mark>${b.answers[0]}</mark>${b.after}</strong><p>${b.en}</p></div></div>`).join('')}`;
  if(tab===2)data=`<h2>Verb practice</h2><p>Match the subject to a pronoun first. A single name usually takes the <b>il / elle</b> form. Two names take <b>ils / elles</b>. Include yourself for <b>nous</b>, or the person you’re talking to for <b>vous</b>.</p>
  ${u.verbs.map(v=>`<div class="verb"><h3>${v.inf} <small>${v.time}</small></h3><div class="vtable">${v.values.map((value,i)=>{
    let s=['je','tu','il','nous','vous','ils'][i];let t=(i===0&&/^[aeéêhiouy]/.test(value)?'j’':s+' ')+value;
    if(v.key.endsWith(':pc')&&['arriver','partir','aller'].includes(v.inf)&&i>2)t+='s';
    return `<span lang="fr">${listen(t)}${t}</span>`;
  }).join('')}</div></div>`).join('')}${u.id===20?'<p>For verbs that use être in the past, add e for feminine and s for plural. These examples use masculine subjects.</p>':''}`;
  if(tab===3)data=`<h2>Find the question</h2><p>Read the reply, then try asking the question aloud. Reveal a few ways to ask it.</p>${u.questions.map(q=>`<div class="example">${listen(q.fr)}<div><strong lang="fr">${q.fr}</strong><p>${q.hint}</p><details><summary>Show questions</summary>${q.answers.map(a=>`<div lang="fr">${listen(a)}${a}</div>`).join('')}</details></div></div>`).join('')}`;
  main.innerHTML=`<div class="crumb"><a href="#learn">Course units</a> / ${levels[u.level]} / ${tag(u)}</div>
  <div class="lesson"><aside><img src="${art(u)}" alt=""><div><h1 lang="fr">${u.title}</h1><p>${u.topic}</p>
  ${steps.map((s,i)=>`<a class="step ${i===tab?'selected':''}" href="#unit/${u.id}/${i}"><span class="num ${seen.includes(i)?'checked':''}">${seen.includes(i)?icon('check',14):i+1}</span>${s}</a>`).join('')}
  <a class="step" href="#practice">${icon('practice')}Practice &amp; tests</a></div></aside>
  <section class="read">${data}<div class="actions">${button('finish',tab===3?'Finish lesson':'Complete section','btn dark')}${button('quiz',icon('bolt',16)+'Practice this','btn',`data-mode="${['translate','blank','grammar','question'][tab]}"`)}</div></section></div>`;
}
const modes={
  quick:['Quick quiz','A little of everything with instant feedback.','bolt'],
  vocab:['Vocabulary test','Translate, match meanings and fill in blanks.','vocabulary'],
  grammar:['Grammar test','Conjugate verbs to fit the subject and tense.','write'],
  test:['Unit test','All five question types. See results at the end.','test'],
  translate:['Translate','Write the French for an English word or phrase.','learn'],
  match:['Match meanings','Pair French words with definitions and meanings.','match'],
  blank:['Fill in the blank','Complete a sentence in French.','blank'],
  question:['Write the question','Read a reply and ask the question in French.','question']
};
function practice(){
  const u=current();
  const tile=key=>{const [name,desc,i]=modes[key];return button('quiz',`<span class="round">${icon(i,20)}</span><div><h3>${name}</h3><p>${desc}</p><small>${plan[key].length} questions</small></div>`,'tile',`data-mode="${key}"`)};
  main.innerHTML=`<div class="pagehead"><h1>Practice</h1>${selectUnit(u.id)}</div>
    <div class="practicehead"><img src="${art(u)}" alt=""><div><div class="overline">${levels[u.level]} · ${tag(u)}</div><h2 lang="fr">${u.title}</h2><p>${u.topic}</p></div><a class="btn" href="#unit/${u.id}">Study lesson</a></div>
    <h2>Quizzes & tests</h2><div class="tiles">${['quick','vocab','grammar','test'].map(tile).join('')}</div>
    ${skillList(u)}<h2>Practice one question type</h2><div class="tiles">${['translate','match','blank','question'].map(tile).join('')}</div>`;
}
function vocabulary(){
  main.innerHTML=`<div class="pagehead"><h1>Vocabulary</h1>${selectUnit(bankUnit,true)}</div>
  <div class="banktools"><label class="search">${icon('search')}<input type="search" placeholder="Search French or English" aria-label="Search French or English" value="${esc(term)}"></label>
  ${button('saved',icon('save',16)+'Saved','btn',`aria-pressed="${savedOnly}"`)}</div><div id="found"></div>`;
  searchWords();
}
function searchWords(){
  const list=byLevel().filter(u=>bankUnit==='all'||u.id==bankUnit).map(u=>[u,u.words.filter(w=>(!savedOnly||state.stars.includes(w.key))&&normalize(w.en+' '+w.answers.join(' ')).includes(normalize(term)))]).filter(([,words])=>words.length);
  $('#found').innerHTML=list.map(([u,words])=>`<h3>${tag(u)} · ${u.title}</h3><div class="words">${words.map(wordLine).join('')}</div>`).join('')||`<div class="empty">${savedOnly&&!term?'Bookmark a word to see it here.':'No matching words. Try another search.'}</div>`;
}
function progress(){
  const units=byLevel(),runs=state.history.filter(x=>course[x.id].level===state.level);
  main.innerHTML=`<div class="pagehead"><h1>Progress</h1><span>${levels[state.level]}</span></div><div class="stats">${[[units.filter(complete).length+' / 8','Units completed'],[runs.length,'Quizzes & drills'],[runs.length?Math.round(runs.reduce((s,x)=>s+x.score,0)/runs.length)+'%':'—','Average score']].map(([v,t])=>`<div><h2>${v}</h2><p>${t}</p></div>`).join('')}</div>
  <h2>Course progress</h2><p>Finish four sections and take the unit test to complete a unit. This browser saves your progress.</p>
  ${units.map(u=>`<a class="report" href="#unit/${u.id}"><img src="${art(u)}" alt=""><div><strong>${tag(u)} · ${u.title}</strong><p>${completed(u).length}/4 sections · ${state.skills?.[u.id]?.length||0}/5 classroom skills</p></div><span>${best(u)<0?'No unit test yet':'Best test · '+best(u)+'%'}</span></a>`).join('')}
  <h2>Recent results</h2>${runs.slice(-10).reverse().map(x=>`<div class="report"><div><strong>${course[x.id].title} · ${modes[x.mode][0]}</strong><p>${new Date(x.date).toLocaleDateString()}</p></div><span>${x.score}%</span></div>`).join('')||'<p>Take your first quiz to see results here.</p>'}`;
}
function render(){
  if(sheet.open)closeSheet();stopSound();
  let [page,id]=path();
  if(page==='unit'&&/^[0-9]+$/.test(id)&&Object.hasOwn(course,id)){state.level=course[id].level;state.last[state.level]=+id;save()}
  else if(!Object.hasOwn(nav,page))page='learn';
  header(page==='unit'?'learn':page);
  if(page==='unit')lesson(course[id]);else ({learn:home,practice,vocabulary,progress})[page]();
  document.title=(page==='unit'?course[id].title:nav[page])+' · Parlons';
  window.scrollTo(0,0);
  main.focus({preventScroll:true});
}

// Activity plans. Match questions use four pairs from the same unit.
const plan={
  quick:['translate','match','blank','question','grammar'],
  vocab:['translate','translate','translate','translate','match','match','blank','blank','blank','blank'],
  test:Array(3).fill(['translate','match','blank','question','grammar']).flat(),
  grammar:Array(6).fill('grammar'),translate:Array(8).fill('translate'),match:Array(4).fill('match'),
  blank:Array(4).fill('blank'),question:Array(4).fill('question')
};
function shuffle(arr){
  const out=arr.slice();
  for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
  return out;
}
function build(u,mode){
  const defs=shuffle(u.words.filter(w=>w.clue));
  const words=shuffle(u.words.filter(w=>!w.clue)), fill=shuffle(u.blanks), qs=shuffle(u.questions);
  const order=shuffle(u.verbs.map((_,i)=>i));
  const grammar=shuffle([0,1,2,3,4,5]).map((i,j)=>u.grammar[i+6*order[j%order.length]]);
  if(mode==='translate')words.push(...defs.splice(0));
  else if(mode!=='match'){words.push(...defs.splice(4));}
  const bank=shuffle(words);
  return plan[mode].map(type=>{
    if(type==='match'){
      const pairs=(defs.length>=4?defs.splice(0,4).map(w=>({...w,en:w.clue})):bank.splice(0,4));
      let order=shuffle([0,1,2,3]); if(order.every((n,i)=>i===n))order.reverse();
      return {type,pairs,order};
    }
    return {type,...({translate:bank,blank:fill,question:qs,grammar})[type].pop()};
  });
}
function normalize(s,strict=false){
  let str=s.trim().toLowerCase().replace(/[’‘ʼ`]/g,"'").replace(/[‐‑–—-]/g,' ').replace(/[?!,.;:«»"]/g,'').replace(/\s*'\s*/g,"'").replace(/\s+/g,' ').trim();
  return strict?str:str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('œ','oe');
}
function grade(q,raw,strict=false){
  if(q.type==='match'){
    const points=raw.filter((a,i)=>a===i).length;
    return {ok:points===4,points,max:4,raw:[...raw]};
  }
  const options=q.answers.slice();
  if(q.type==='translate')for(const s of q.answers){
    const noun=s.replace(/^(le |la |les |un |une |l’)/,'');
    if(noun!==s)options.push(noun);
    if(s.startsWith('le '))options.push('un '+noun);
    if(s.startsWith('la '))options.push('une '+noun);
    if(s.startsWith('les '))options.push('des '+noun);
  }
  const matches=exact=>options.some(s=>normalize(raw,exact)===normalize(s,exact));
  const ok=matches(strict);
  return {raw,ok,points:+ok,max:1,accent:ok&&!matches(true)};
}
function begin(mode,retry){
  const u=current();
  stopSound();
  quiz={u,mode,items:retry||build(u,mode),index:0,marks:[],retry:!!retry};
  showItem();
}
const prompts={translate:'Translate into French',match:'Match each pair',blank:'Fill in the blank',question:'Write the question',grammar:'Conjugate the verb'};
function quizHeader(title){
  const {u,mode,retry}=quiz;
  return `<div class="dialoghead"><div class="overline">${tag(u)} <i></i> ${retry?'Review':modes[mode][0]}</div>${closeBtn()}</div><h2 id="sheetTitle" tabindex="-1">${title}</h2>`;
}
function showItem(){
  const {index,items,mode}=quiz;
  const q=items[index];
  quiz.picks=[null,null,null,null];quiz.active=null;
  let task;
  if(q.type==='match')task=`<p>Select a French expression, then its definition or meaning. Tap a pair again to change it.</p><div id="pairs"></div>`;
  else {
    let prompt=`<div class="stimulus">${q.en}</div>`;
    if(q.type==='blank'||q.type==='grammar')prompt=`<div class="stimulus" lang="fr">${q.before}<span class="gap">___</span>${q.after}</div><p>${q.type==='grammar'?`<strong lang="fr">${q.inf}</strong> · ${q.time}`:q.en}</p>`;
    if(q.type==='question')prompt=`<p>What French question would get this reply?</p><div class="stimulus" lang="fr">${q.fr}</div>${mode==='test'?'':`<p>${q.hint}</p>`}`;
    task=prompt+`<input type="text" lang="fr" id="answer" aria-label="Your answer in French" placeholder="${q.type==='question'?'Type your question':'Your answer in French'}" required autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="180">
    <div class="accents">${[...'àâçéèêëîïôœùûüÿ’'].map(c=>`<button type="button" data-do="accent">${c}</button>`).join('')}</div>`;
  }
  modal(quizHeader(prompts[q.type])+`<div class="meter"><progress value="${index+1}" max="${items.length}"></progress>${index+1} / ${items.length}</div>
    <form id="task">${task}<div id="feedback" role="status"></div><div class="actions"><button id="submit" class="btn dark" type="submit" disabled>${mode==='test'?(index===items.length-1?'Finish test':'Next question'):'Check answer'}</button>
    ${mode==='test'?'<small>Results at the end</small>':'<button type="button" data-do="skip">Show answer</button>'}</div></form>`,'exercise');
  if(q.type==='match')displayPairs();
  else if(matchMedia('(min-width:760px)').matches)$('#answer').focus({preventScroll:true});
}
function displayPairs(){
  const q=quiz.items[quiz.index], picks=quiz.picks;
  const choice=(i,side)=>{
    let paired=side==='left'?picks[i]!=null:picks.includes(i);
    let num=side==='left'?i:picks.indexOf(i);
    return `<button type="button" data-do="${side}" data-id="${i}" aria-pressed="${paired||side==='left'&&quiz.active===i}" class="pair ${paired?'paired':''}" style="--tone:${['#e2edfa','#fae5d7','#e7e0f8','#daefe5'][num]}">${paired?`<b>${num+1}</b>`:''}${q.pairs[i][side==='left'?'fr':'en']}</button>`;
  };
  $('#pairs').innerHTML=[0,1,2,3].map(i=>choice(i,'left')+choice(q.order[i],'right')).join('');
  $('#submit').disabled=picks.includes(null);
}
function explanation(q,m,review=false){
  if(q.type==='match')return `<p>${m.points} of 4 pairs correct</p>`+q.pairs.map((w,i)=>`<div class="correction">${icon(m.raw[i]===i?'check':'close',15)} ${w.fr} · ${w.en}${m.raw[i]!==i&&m.raw[i]!=null?`<small>You chose ${q.pairs[m.raw[i]].en}</small>`:''}</div>`).join('');
  const sample=m.ok&&q.type!=='translate'?q.answers.find(s=>normalize(s)===normalize(m.raw))||q.answers[0]:q.answers[0];
  const text=q.type==='blank'||q.type==='grammar'?q.before+sample+q.after:sample;
  return `${review?'<p>'+(q.type==='question'?q.fr:q.en||q.reason)+'</p>':''}
  ${review&&!m.ok?'<p>Your answer · '+esc(m.raw||'Skipped')+'</p>':''}
  <div class="correction">${listen(text)}<strong lang="fr">${text}</strong></div>
  ${m.accent?'<p>Check the accents in the example.</p>':''}
  ${q.type==='grammar'?`<p>${q.reason} · <b>${q.answers.join(' / ')}</b></p>`:''}
  ${q.type==='question'?`<details><summary>Other accepted questions</summary>${q.answers.filter(s=>s!==sample).map(s=>'<p lang="fr">'+s+'</p>').join('')}</details>`:''}`;
}

function submitAnswer(skip=false){
  if(!quiz)return;
  const {items,index,mode,marks}=quiz;
  if(marks[index]||$('#confirm'))return;
  const q=items[index],raw=q.type==='match'?quiz.picks:$('#answer').value.trim();
  if(!skip&&(!raw||Array.isArray(raw)&&raw.includes(null)))return;
  const mark=grade(q,raw,state.strict);marks.push(mark);
  if(mode==='test'){advance();return}
  $('#task').querySelectorAll('input,button').forEach(el=>el.disabled=true);
  $('#feedback').className=mark.ok?'yes':'no';
  $('#feedback').innerHTML=`<b>${mark.ok?'Très bien !':q.type==='question'?'Compare with this question':'Review the answer'}</b>${explanation(q,mark)}`;
  $('#task .actions').innerHTML=button('next',index===items.length-1?'See results':'Next question','btn dark','type="button"');
  $('#task [data-do=next]').focus();
}
function advance(){
  stopSound();quiz.index++;
  if(quiz.index<quiz.items.length){showItem();return}
  const {u,marks,items,mode,retry}=quiz;
  const points=marks.reduce((a,m)=>a+m.points,0);
  const total=marks.reduce((a,m)=>a+m.max,0);
  const score=Math.round(points/total*100);
  if(!retry){state.history.push({id:u.id,mode,date:Date.now(),score});save()}
  const wrong=items.filter((_,i)=>!marks[i].ok);quiz.wrong=wrong;
  modal(quizHeader(score===100?'Excellent !':'Your results')+`<div class="result"><b>${score}%</b><p>${points} of ${total} points · Each matched pair earns one point.</p></div>
  <div class="actions">${wrong.length?button('retry','Retry missed','btn dark'):button('quiz','Try again','btn dark',`data-mode="${mode}"`)}${button('close','Done','btn')}</div>
  ${wrong.length?'<h3>Review missed answers</h3>':''}${items.map((q,i)=>marks[i].ok?'':`<div class="review"><small>${i+1} · ${prompts[q.type]}</small>${explanation(q,marks[i],true)}</div>`).join('')}`,'exercise');
}
function askClose(){
  if(quiz&&quiz.index<quiz.items.length){
    if(!$('#confirm')){
      const d=document.createElement('div');d.id='confirm';
      d.innerHTML=`<span>Leave without saving this attempt?</span>${button('exit','Leave','btn')}${button('stay','Keep going','btn dark')}`;
      sheet.prepend(d);$('#task').inert=true;sheet.scrollTop=0;
      d.querySelector('[data-do=stay]').focus();
    }
  }else closeSheet();
}
function settings(){
  modal(`<div class="dialoghead"><h2 id="sheetTitle" tabindex="-1">Study settings</h2>${closeBtn()}</div>
  <label class="pref">French audio speed<select id="rate">${[.65,.85,1].map((speed,i)=>`<option value="${speed}" ${state.speed===speed?'selected':''}>${['Slow','Steady','Natural'][i]}</option>`).join('')}</select></label>
  <label class="pref">Require exact accents<input type="checkbox" id="strict" ${state.strict?'checked':''}></label>
  <p>When this is off, you still get credit for missing accents. You’ll see the spelling to practice.</p>
  <p>Questions are checked against a list of possible answers. A different phrasing may also be correct.</p><p><small>French audio was synthesized with <a class="link" href="https://huggingface.co/rhasspy/piper-voices/blob/main/fr/fr_FR/siwis/medium/MODEL_CARD" target="_blank" rel="noopener">Piper SIWIS</a>. <a class="link" href="https://datashare.ed.ac.uk/handle/10283/2353" target="_blank" rel="noopener">SIWIS French Speech Synthesis Database</a> by J. Yamagishi, P.-E. Honnet, P. Garner and A. Lazaridis (2017) · <a class="link" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></small></p>
  <div class="actions">${button('close','Done','btn dark')}${button('about','Tyee course guide','btn')}</div>`);
}
function about(){
  const urls=['v1772044649/bsd405org/lejixqwrurngdj1p4oyr/26-276thgrOnlineRegistrationInstructionsElectivesRequest.pdf','v1772044657/bsd405org/ncpcbo6dcykf5mclhvok/26-277thgrOnlineRegistrationInstructionsElectivesRequest.pdf','v1772044662/bsd405org/jmvcjxdza88yhvwms13j/26-278thgrOnlineRegistrationInstructionsElectiveRequest.pdf'];
  modal(`<div class="dialoghead"><h2 id="sheetTitle" tabindex="-1">Tyee course guide</h2>${closeBtn()}</div>
  <p>Parlons is an independent study tool. Tyee Middle School publishes the French levels and proficiency goals. We created the eight units at each level. Your teacher’s topics, unit order and grading may differ.</p>
  ${levels.map((l,i)=>`<div class="pref"><strong>${l}</strong><span>${meta[i]} · ${['Novice Mid','Novice High','Intermediate Low'][i]}</span></div>`).join('')}
  <p>Under Practice, choose a unit to work on reading, listening, writing, presenting or conversation. Take a quiz for feedback or a unit test to check all five question types together.</p>
  <p><a class="link" href="https://tyee.bsd405.org/academics/curriculum" target="_blank" rel="noopener">Tyee world language curriculum</a></p>
  <p>2026–27 course requests · ${urls.map((url,i)=>`<a class="link" href="https://resources.finalsite.net/images/${url}#page=2" target="_blank" rel="noopener">Grade ${i+6}</a>`).join(' · ')}</p>`);
}
let audioClip=null;
function finishSpeaking(b){
  b.classList.remove('playing');
  b.removeAttribute('aria-busy');
  if(b.classList.contains('btn'))b.innerHTML=icon('sound')+'Listen in French';
}
function stopSound(){
  if(audioClip){audioClip.pause();audioClip=null}
  document.querySelectorAll('.playing').forEach(finishSpeaking);
}
function speak(b){
  const active=b.classList.contains('playing');
  stopSound();
  if(active)return;
  const track=tracks.get(b.dataset.text);
  if(track==null){toast('No audio for this phrase yet.');return}
  const clip=new Audio('media/'+track+'.mp3');
  clip.playbackRate=state.speed;
  audioClip=clip;
  const finish=()=>{
    if(audioClip!==clip)return;
    audioClip=null;finishSpeaking(b);
  };
  const fail=()=>{
    if(audioClip!==clip)return;
    finish();toast('Audio couldn’t load. Please try again.');
  };
  clip.onplaying=()=>{
    if(audioClip!==clip)return;
    b.classList.add('playing');
    b.setAttribute('aria-busy','true');
    if(b.classList.contains('btn'))b.innerHTML=icon('sound')+'Playing · Stop';
  };
  clip.onended=finish;
  clip.onerror=fail;
  clip.play().catch(fail);
}
function closeMenus(){
  document.querySelectorAll('.options').forEach(el=>{el.hidden=true;el.previousElementSibling.setAttribute('aria-expanded','false')});
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-do]'),action=b?.dataset.do;
  if(action!=='menu')closeMenus();
  if(!b||b.disabled)return;
  const id=+b.dataset.id, value=b.dataset.value;
  switch(action){
    case 'menu':{
      const el=b.nextElementSibling,show=el.hidden;closeMenus();el.hidden=!show;
      b.setAttribute('aria-expanded',show);break;
    }
    case 'level':
      filter='All units';state.level=id;save();bankUnit='all';term='';savedOnly=false;
      if(path()[0]==='unit')location.hash='learn';else render();break;
    case 'view':state.view=value;save();home();break;
    case 'filter':filter=value;home();break;
    case 'save':case 'star':{
      const isWord=action==='star',key=isWord?b.dataset.id:id;
      toggle(isWord?state.stars:state.saved,key);save();
      if(isWord&&savedOnly)searchWords();
      else if(!isWord&&filter==='Saved')home();
      else b.outerHTML=bookmark(key,isWord);
      break;
    }
    case 'saved':savedOnly=!savedOnly;vocabulary();break;
    case 'about':about();break;
    case 'settings':settings();break;
    case 'speak':speak(b);break;
    case 'close':askClose();break;
    case 'exit':closeSheet();break;
    case 'stay':$('#confirm').remove();$('#task').inert=false;break;
    case 'finish':{
      const u=current(),all=state.done[u.id]??=[];
      if(!all.includes(tab))all.push(tab);save();
      if(tab===3)location.hash='practice';else location.hash='unit/'+u.id+'/'+(tab+1);
      break;
    }
    case 'quiz':begin(b.dataset.mode);break;
    case 'accent':{
      const a=$('#answer');a.setRangeText(b.textContent,a.selectionStart,a.selectionEnd,'end');a.focus();a.dispatchEvent(new Event('input',{bubbles:true}));break;
    }
    case 'left':case 'right':{
      const p=quiz.picks;
      if(action==='left'){
        p[id]=null;quiz.active=quiz.active===id?null:id;
      }else if(quiz.active!=null){
        if(p.includes(id))p[p.indexOf(id)]=null;
        p[quiz.active]=id;quiz.active=null;
      }else if(p.includes(id))p[p.indexOf(id)]=null;
      else {toast('Select a French expression first.');return}
      displayPairs();break;
    }
    case 'next':if(!$('#confirm'))advance();break;
    case 'skip':submitAnswer(true);break;
    case 'retry':begin(quiz.mode,quiz.wrong);break;
    case 'skill':startSkill(b.dataset.key);break;
    case 'model':revealSkill();break;
    case 'choice':checkChoice(b);break;
    case 'turn':nextTurn();break;
    case 'skillDone':finishSkill();break;
  }
});
document.addEventListener('change',e=>{
  if(e.target.id==='chooseUnit'){
    if(path()[0]==='practice'){state.last[state.level]=+e.target.value;save();practice()}
    else{bankUnit=e.target.value;vocabulary()}
  }
  if(e.target.id==='rate'){state.speed=+e.target.value;save()}
  if(e.target.id==='strict'){state.strict=e.target.checked;save()}
});
document.addEventListener('input',e=>{
  if(e.target.type==='search'){term=e.target.value;searchWords()}
  if(e.target.id==='answer')$('#submit').disabled=!e.target.value.trim();
});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='task')submitAnswer()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()});
sheet.addEventListener('cancel',e=>{e.preventDefault();askClose()});
window.addEventListener('hashchange',render);
render();

