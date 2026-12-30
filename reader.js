const bnNames = 'ফাতিহা বাকারা আলে-ইমরান নিসা মায়িদা আনআম আরাফ আনফাল তাওবা ইউনুস হুদ ইউসুফ রাদ ইবরাহিম হিজর নাহল ইসরা কাহফ মারইয়াম ত্বহা আম্বিয়া হজ মুমিনুন নূর ফুরকান শুআরা নামল কাসাস আনকাবুত রূম লুকমান সাজদা আহযাব সাবা ফাতির ইয়াসিন সাফফাত সাদ যুমার গাফির ফুসসিলাত শূরা যুখরুফ দুখান জাসিয়া আহকাফ মুহাম্মদ ফাতহ হুজুরাত কাফ যারিয়াত তূর নাজম কামার রহমান ওয়াকিয়া হাদিদ মুজাদালা হাশর মুমতাহিনা সফ জুমুআ মুনাফিকুন তাগাবুন তালাক তাহরিম মুলক কলম হাক্কাহ মাআরিজ নূহ জিন মুযযাম্মিল মুদ্দাসসির কিয়ামাহ ইনসান মুরসালাত নাবা নাযিআত আবাসা তাকভীর ইনফিতার মুতাফফিফিন ইনশিকাক বুরুজ তারিক আলা গাশিয়াহ ফজর বালাদ শামস লাইল দুহা ইনশিরাহ তিন আলাক কদর বাইয়িনাহ যিলযাল আদিয়াত কারিয়াহ তাকাসুর আসর হুমাযাহ ফিল কুরাইশ মাউন কাউসার কাফিরুন নাসর লাহাব ইখলাস ফালাক নাস'.split(' ')
const byId = id => document.getElementById(id)
const tr = (b,e) => state.lang==='bn'?b:e
const norm = s => String(s).normalize('NFD').toLowerCase().replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[\u064b-\u065f\u0670\s'’-]/g,'')
const dialog = byId('reader'), list = byId('verses'), sound = byId('recite')
let marks = new Set(JSON.parse(localStorage.getItem('bd.marks')||'[]'))
let chapter, rows=[], current, version=0, observer
function shortcuts(){
 for(const bar of document.querySelectorAll('.shortcuts')){
  bar.replaceChildren()
  function add(text,fn){const el=document.createElement('button');el.textContent=text;el.onclick=fn;bar.append(el);return el}
  if(bar.id==='front'){
   add(tr('কুরআন পড়ুন','Read Quran'),()=>navigateTab('quran')).className='primary'
   add(tr('নামাজের সময়','Prayer times'),()=>navigateTab('namaz'))
   add(tr('তাসবিহ','Tasbih'),()=>navigateTab('tools'))
  }else{
   for(const n of [1,18,36,55,67])add(tr(bnNames[n-1],state.surahs[n-1]?.englishName||'#'+n),()=>readChapter(n))
  }
  const resume=localStorage.getItem('bd.last')
  const jump=key=>readChapter(...key.split(':').map(Number))
  if(resume)add(tr('শেষ পাঠ ','Resume ')+resume,()=>jump(resume))
  if(marks.size){
   const menu=document.createElement('select')
   menu.add(new Option(tr('বুকমার্ক','Bookmarks')+' · '+marks.size,''))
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
  state.surahs=data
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
 localStorage.setItem('bd.last',chapter+':'+(i+1))
 byId('progressRead').textContent=chapter+':'+(i+1)+' / '+rows.length
 byId('jumpVerse').value=i+1
}
function focusVerse(i){
 const a=list.children[i]
 if(!a||!rows[i])return
 list.querySelector('.active')?.classList.remove('active')
 a.classList.add('active')
 a.scrollIntoView({block:'start'})
 savePosition(i)
}
let playing=-1
function reciteVerse(i){
 if(!rows[i])return
 playing=i
 focusVerse(i)
 sound.src='https://cdn.islamic.network/quran/audio/128/'+byId('voice').value+'/'+rows[i].number+'.mp3'
 sound.playbackRate=+byId('pace').value
 sound.play().catch(e=>{if(e.name!=='AbortError')byId('progressRead').textContent=tr('অডিও পাওয়া যায়নি','Audio unavailable')})
}
sound.onended=()=>{if(rows[playing+1])reciteVerse(playing+1)}
dialog.onclose=()=>{version++;observer?.disconnect();sound.pause();shortcuts()}
function paint(){
 observer?.disconnect()
 list.replaceChildren()
 const mode=byId('edition').value
 observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting)savePosition(+entry.target.dataset.i)
 },{root:list,rootMargin:'0px 0px -'+Math.max(0,list.clientHeight-50)+'px 0px'})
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
   star.setAttribute('aria-pressed',marks.has(key))
  })
  star.setAttribute('aria-pressed',marks.has(key))
  const copy=action(tr('কপি','Copy'),async()=>{
   try{await navigator.clipboard.writeText([key,...Array.from(article.querySelectorAll('p'),p=>p.textContent)].join('\n'));copy.textContent='✓'}catch{copy.textContent=tr('কপি হয়নি','Copy failed')}
  })
  for(const lang of ['ar','bn','en']){
   if(lang!=='ar'&&mode!==lang&&mode!=='both')continue
   const p=document.createElement('p');p.lang=lang;p.textContent=v[lang]
   if(lang==='ar')p.dir='rtl'
   article.append(p)
  }
  list.append(article);observer.observe(article)
 })
}
async function readChapter(n,verse=1){
 if(!Number.isInteger(n)||n<1||n>114)return
 const request=++version
 observer?.disconnect();sound.pause();sound.removeAttribute('src');sound.load();playing=-1
 state.audio.pause()
 chapter=n;rows=[]
 if(!dialog.open)dialog.showModal()
 list.textContent=tr('আয়াত লোড হচ্ছে…','Loading verses…')
 byId('progressRead').textContent='#'+n
 byId('jumpVerse').replaceChildren()
 byId('verseSearch').value=''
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
  paint();focusVerse(rows[verse-1]?verse-1:0)
 }catch{
  if(request!==version)return
  list.innerHTML='<button>↻ '+tr('আয়াত লোড হয়নি। আবার চেষ্টা করুন','Could not load verses. Retry')+'</button>'
  list.firstChild.onclick=()=>readChapter(n,verse)
 }
}
byId('edition').value=localStorage.getItem('bd.edition')||state.lang
byId('edition').onchange=e=>{localStorage.setItem('bd.edition',e.target.value);if(rows.length){paint();focusVerse(current)}}
byId('verseSearch').oninput=e=>{
 const term=norm(e.target.value)
 const matches=rows.map((r,i)=>[r.ar,r.bn,r.en].some(s=>norm(s).includes(term))?i:-1).filter(i=>i>=0)
 byId('hits').replaceChildren(new Option(matches.length+tr(' ফলাফল',' matches'),''))
 for(const i of matches)byId('hits').add(new Option(chapter+':'+(i+1),i+1))
 if(matches.length)focusVerse(matches[0])
}
shortcuts()
function dailyPanel(){
 const rad=Math.PI/180,lat=state.lat*rad,d=(39.8262-state.lng)*rad
 const bearing=(Math.atan2(Math.sin(d),Math.cos(lat)*Math.tan(21.4225*rad)-Math.sin(lat)*Math.cos(d))/rad+360)%360
 byId('dailyTitle').textContent=tr('আজকের সালাত · কিবলা ','Today’s prayers · Qibla ')+bearing.toFixed(1)+tr('° উত্তর থেকে ঘড়ির দিকে','° clockwise from true north')
 const daily=byId('daily')
 daily.replaceChildren()
 const key='bd.day.'+new Date().toLocaleDateString('sv-SE')
 let mask=Number(localStorage.getItem(key))
 tr(['ফজর','যোহর','আসর','মাগরিব','ইশা'],['Fajr','Dhuhr','Asr','Maghrib','Isha']).forEach((name,i)=>{
  const btn=document.createElement('button')
  const paint=()=>{btn.textContent=(mask&(1<<i)?'✓ ':'○ ')+name;btn.setAttribute('aria-pressed',!!(mask&(1<<i)))}
  btn.onclick=()=>{mask^=1<<i;localStorage.setItem(key,mask);paint()}
  paint();daily.append(btn)
 })
}
for(const id of ['method','school']){
 const el=byId(id)
 el.value=localStorage.getItem('bd.'+id)||el.value
 el.onchange=()=>{localStorage.setItem('bd.'+id,el.value);updateAll()}
}
dailyPanel()
