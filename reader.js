const bnNames = 'ফাতিহা বাকারা আলে-ইমরান নিসা মায়িদা আনআম আরাফ আনফাল তাওবা ইউনুস হুদ ইউসুফ রাদ ইবরাহিম হিজর নাহল ইসরা কাহফ মারইয়াম ত্বহা আম্বিয়া হজ মুমিনুন নূর ফুরকান শুআরা নামল কাসাস আনকাবুত রূম লুকমান সাজদা আহযাব সাবা ফাতির ইয়াসিন সাফফাত সাদ যুমার গাফির ফুসসিলাত শূরা যুখরুফ দুখান জাসিয়া আহকাফ মুহাম্মদ ফাতহ হুজুরাত কাফ যারিয়াত তূর নাজম কামার রহমান ওয়াকিয়া হাদিদ মুজাদালা হাশর মুমতাহিনা সফ জুমুআ মুনাফিকুন তাগাবুন তালাক তাহরিম মুলক কলম হাক্কাহ মাআরিজ নূহ জিন মুযযাম্মিল মুদ্দাসসির কিয়ামাহ ইনসান মুরসালাত নাবা নাযিআত আবাসা তাকভীর ইনফিতার মুতাফফিফিন ইনশিকাক বুরুজ তারিক আলা গাশিয়াহ ফজর বালাদ শামস লাইল দুহা ইনশিরাহ তিন আলাক কদর বাইয়িনাহ যিলযাল আদিয়াত কারিয়াহ তাকাসুর আসর হুমাযাহ ফিল কুরাইশ মাউন কাউসার কাফিরুন নাসর লাহাব ইখলাস ফালাক নাস'.split(' ')


const norm = s => String(s).normalize('NFD').toLowerCase().replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[\u064b-\u065f\u0670\s'’-]/g,'')
const dialog = byId('reader'), list = byId('verses'), sound = byId('recite')
let marks = new Set(JSON.parse(localStorage.getItem('bd.marks')||'[]'))
let chapter, rows=[], current, version=0, manual=false
function shortcuts(){
 for(const bar of document.querySelectorAll('.shortcuts')){
  bar.replaceChildren()
  function add(text,fn){const el=document.createElement('button');el.textContent=text;el.onclick=fn;bar.append(el);return el}
  {
   for(const n of [1,18,36,55,67])add(tr(bnNames[n-1],state.surahs[n-1]?.englishName||'#'+n),()=>readChapter(n))
  }
  const resume=localStorage.getItem('bd.last')
  const jump=key=>readChapter(...key.split(':').map(Number))
  if(resume)add(tr('শেষ পাঠ ','Resume ')+resume,()=>jump(resume))
  if(marks.size){
   const menu=document.createElement('select')
   menu.setAttribute('aria-label','Bookmarks');menu.add(new Option(tr('বুকমার্ক','Bookmarks')+' · '+marks.size,''))
   for(const key of marks)menu.add(new Option(key+' '+tr(bnNames[key.split(':')[0]-1],''),key))
   menu.onchange=()=>{if(menu.value)jump(menu.value);menu.selectedIndex=0}
   bar.append(menu)
  }
 }
}
async function getData(path){
 const res=await fetch('https://api.alquran.cloud/v1/'+path,{signal:AbortSignal.timeout(16000)})
 if(!res.ok)throw Error(res.status)
 return (await res.json()).data
}
async function loadQuran(){
 shortcuts()
 try{
  const data=await getData('surah')
  if(data.length!==114)throw Error()
  state.surahs=data;if(dialog.open&&state.lang==='en')byId('chapterTitle').textContent=data[chapter-1].englishName
  renderSurahList(byId('quran-search').value)
  shortcuts()
 }catch{
  byId('surah-grid').innerHTML='<button onclick="loadQuran()">↻ '+tr('সূরা তালিকা আবার লোড করুন','Retry surah list')+'</button>'
 }
}
function renderSurahList(value=''){
 const grid=byId('surah-grid'), q=norm(value).replace(/^আল/,'')
 grid.replaceChildren()
 for(const s of state.surahs){
  const n=s.number,b=bnNames[n-1]
  if(q && ![b,s.englishName,s.name].some(v=>norm(v).includes(q)) && +q!==n)continue
  const card=document.createElement('button')
  card.className='glass-morphism glass-hover rounded-2xl p-4 flex items-center gap-3'
  card.innerHTML='<strong class="text-emerald-600 dark:text-emerald-300"></strong><span class="flex-1 min-w-0"><b class="block"></b><small></small></span><span dir="rtl" lang="ar" class="font-arabic text-xl"></span>'
  card.firstChild.textContent=tr(toBn(n),n)
  card.querySelector('b').textContent=tr(b,s.englishName)
  card.querySelector('small').textContent=tr(s.englishName+' · '+toBn(s.numberOfAyahs)+' আয়াত',s.revelationType+' · '+s.numberOfAyahs+' verses')
  card.lastChild.textContent=s.name
  card.onclick=()=>readChapter(n)
  grid.append(card)
 }
 if(!grid.childElementCount)grid.textContent=tr('সূরা পাওয়া যায়নি','No matching surah')
}
function filterQuran(v){renderSurahList(v)}
function savePosition(i){
 if(!rows[i])return
 current=i
 history.replaceState(null,'','quran.html?surah='+chapter+'&verse='+(i+1))
 localStorage.setItem('bd.last',chapter+':'+(i+1))
 byId('progressRead').textContent=chapter+':'+(i+1)+' / '+rows.length
 byId('jumpVerse').value=i+1
}
function focusVerse(i){
 const a=list.children[i]
 if(!a||!rows[i])return
 list.querySelector('.active')?.classList.remove('active')
 a.classList.add('active')
 manual=false
 list.scrollTop+=a.getBoundingClientRect().top-list.getBoundingClientRect().top
 savePosition(i)
}
for(const event of ['wheel','touchmove','pointerdown','keydown'])list.addEventListener(event,()=>{manual=true},{passive:true})
list.tabIndex=0
list.addEventListener('scroll',()=>{
 if(!manual||!rows.length||!dialog.open)return
 const bounds=list.getBoundingClientRect()
 const first=document.elementFromPoint(bounds.left+bounds.width/2,bounds.top+28)?.closest('article')
 if(first&&+first.dataset.i!==current){list.querySelector('.active')?.classList.remove('active');first.classList.add('active');savePosition(+first.dataset.i)}
},{passive:true})
let playing=-1
function reciteVerse(i){
 if(!rows[i])return
 playing=i
 focusVerse(i)
 sound.src='https://cdn.islamic.network/quran/audio/128/'+byId('voice').value+'/'+rows[i].number+'.mp3'
 sound.playbackRate=+byId('pace').value
 sound.play().catch(e=>{if(e.name!=='AbortError')byId('progressRead').textContent=tr('অডিও পাওয়া যায়নি','Audio unavailable')})
}
sound.onended=()=>{if(dialog.open&&rows[playing+1])reciteVerse(playing+1)}
dialog.onclose=()=>{history.replaceState(null,'','quran.html');version++;sound.pause();shortcuts()}
function paint(){

 list.replaceChildren()
 const mode=byId('edition').value
 rows.forEach((v,i)=>{
  const article=document.createElement('article'),key=chapter+':'+(i+1)
  article.dataset.i=i
  const actions=document.createElement('div')
  actions.className='flex flex-wrap gap-2 items-center'
  article.append(actions)
  function action(label,fn){
   const el=document.createElement('button');el.textContent=label;el.onclick=fn;actions.append(el);return el
  }
  action('▶ '+key,()=>reciteVerse(i))
  const star=action(tr('☆ রাখুন','☆ Save'),()=>{
   if(marks.has(key))marks.delete(key);else marks.add(key)
   localStorage.setItem('bd.marks',JSON.stringify([...marks]))
   star.setAttribute('aria-pressed',marks.has(key));star.textContent=marks.has(key)?tr('★ রাখা আছে','★ Saved'):tr('☆ রাখুন','☆ Save')
  })
  star.setAttribute('aria-pressed',marks.has(key));star.textContent=marks.has(key)?tr('★ রাখা আছে','★ Saved'):tr('☆ রাখুন','☆ Save')
  const copy=action(tr('কপি','Copy'),async()=>{
   try{await navigator.clipboard.writeText([key,...Array.from(article.querySelectorAll('p'),p=>p.textContent)].join('\n'));copy.textContent='✓'}catch{copy.textContent=tr('কপি হয়নি','Copy failed')}
  })
  for(const lang of ['ar','bn','en']){
   if(lang!=='ar'&&mode!==lang&&mode!=='both')continue
   const p=document.createElement('p');p.lang=lang;p.textContent=v[lang]
   if(lang==='ar')p.dir='rtl'
   article.append(p)
  }
  list.append(article)
 })
}
async function readChapter(n,verse=1){
 if(!Number.isInteger(n)||n<1||n>114)return
 if(!Number.isInteger(verse)||verse<1)verse=1
 const request=++version
 sound.pause();sound.removeAttribute('src');sound.load();playing=-1
 state.audio.pause()
 chapter=n;manual=false;rows=[];history.replaceState(null,'','quran.html?surah='+n+'&verse='+verse)
 if(!dialog.open)dialog.showModal()
 list.textContent=tr('আয়াত লোড হচ্ছে…','Loading verses…')
 byId('progressRead').textContent='#'+n
 byId('jumpVerse').replaceChildren()
 byId('verseSearch').value='';byId('hits').replaceChildren(new Option(tr('ফলাফল','Matches'),''))
 byId('chapterTitle').textContent=tr(bnNames[n-1],state.surahs[n-1]?.englishName||'Surah '+n)
 byId('prevChapter').disabled=n===1;byId('nextChapter').disabled=n===114
 try{
  const data=await getData('surah/'+n+'/editions/quran-uthmani,bn.bengali,en.asad')
  if(request!==version)return
  const [ar,bn,en]=['quran-uthmani','bn.bengali','en.asad'].map(id=>data.find(d=>d.edition.identifier===id&&d.number===n).ayahs)
  if(!ar.length||ar.length!==bn.length||ar.length!==en.length)throw Error()
  rows=ar.map((a,i)=>{
   if(a.numberInSurah!==i+1||a.number!==bn[i].number||a.number!==en[i].number)throw Error()
   return {number:a.number,ar:a.text,bn:bn[i].text,en:en[i].text}
  })
  rows.forEach((_,i)=>byId('jumpVerse').add(new Option(tr('আয়াত ','Verse ')+(i+1),i+1)))
  const index=rows[verse-1]?verse-1:0
  paint();focusVerse(index)
  document.fonts.ready.then(()=>{if(request===version&&!manual&&current===index)focusVerse(index)})
 }catch{
  if(request!==version)return
  list.innerHTML='<button>↻ '+tr('আয়াত লোড হয়নি। আবার চেষ্টা করুন','Could not load verses. Retry')+'</button>'
  list.firstChild.onclick=()=>readChapter(n,verse)
 }
}
const fontControl=byId('fontControl')
fontControl.value=localStorage.getItem('bd.font')||32
function setFont(){
 list.style.setProperty('--size',fontControl.value+'px')
 localStorage.setItem('bd.font',fontControl.value)
 if(rows[current])focusVerse(current)
}
fontControl.oninput=setFont
setFont()
byId('edition').value=localStorage.getItem('bd.edition')||state.lang
byId('edition').onchange=e=>{localStorage.setItem('bd.edition',e.target.value);if(rows.length){paint();focusVerse(current)}}
byId('verseSearch').oninput=e=>{
 const term=norm(e.target.value)
 if(!term){byId('hits').replaceChildren(new Option(tr('ফলাফল','Matches'),''));return}
 const matches=rows.map((r,i)=>[r.ar,r.bn,r.en].some(s=>norm(s).includes(term))?i:-1).filter(i=>i>=0)
 byId('hits').replaceChildren(new Option(matches.length+tr(' ফলাফল',' matches'),''))
 for(const i of matches)byId('hits').add(new Option(chapter+':'+(i+1),i+1))
 if(matches.length)focusVerse(matches[0])
}
shortcuts()

const params=new URLSearchParams(location.search)
if(params.has('surah'))readChapter(Number(params.get('surah')),Number(params.get('verse'))||1)
