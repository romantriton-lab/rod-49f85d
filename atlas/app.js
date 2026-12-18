'use strict'
const $ = id => document.getElementById(id)
const {cards} = archive
const paths = {
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM16 16l6 6',
  tree:'M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
  book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
  feather:'M3 22 17 8M6 19l1-8 8-8q7-3 6 5l-4 4h-4l2 2-4 4z',
  left:'M15 5l-7 7 7 7', right:'M9 5l7 7-7 7', up:'M6 15l6-6 6 6', down:'M6 9l6 6 6-6',
  plus:'M4 12h16M12 4v16', minus:'M4 12h16', x:'M5 5l14 14M19 5 5 19',
  fit:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v6M12 7v.5',
  link:'M10 14a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 10a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2'
}
const icon = key => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`
document.querySelectorAll('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))

// kin — кем человек приходится Дарье; родные в карточке считаются по parents и spouses.
// Поколения от Дарьи: родители — 1-е, бабушки и дедушки — 2-е и так далее.
const people = {}
function person(id, name, portrait, detail, kin, sex, parents, source=id, full) {
  people[id] = {id, name, portrait, detail, kin, sex, parents, source, full:full || cards[source].title}
}
person('darya','Дарья Борисова',3,'','','f',['maxim'],'borisovy','Дарья Борисова')
person('maxim','Максим Борисов',2,'Отец Дарьи','Отец Дарьи','m',['yuri','nelli'],'borisovy','Максим Борисов')
person('anna','Анна Коломыц',3,'Сестра Дарьи','Сестра Дарьи','f',['maxim'],'borisovy','Анна Коломыц')
person('roman','Роман Борисов',2,'Муж Дарьи','Муж Дарьи','m',[],'borisovy','Роман Борисов')
person('alisa','Алиса',3,'род. 2008','Дочь Дарьи','f',['darya','roman'],'borisovy','Алиса')
person('vyacheslav','Вячеслав',2,'род. 2012','Сын Дарьи','m',['darya','roman'],'borisovy','Вячеслав')
person('alyona','Алёна',3,'род. 2016','Дочь Дарьи','f',['darya','roman'],'borisovy','Алёна')
person('pavel','Павел Коломыц',2,'Муж Анны','Муж сестры Дарьи','m',[],'borisovy','Павел Коломыц')
person('danil','Данил',2,'Сын Анны','Племянник Дарьи','m',['anna','pavel'],'borisovy','Данил')
person('alina','Алина',3,'Жена Данила','Жена племянника Дарьи','f',[],'borisovy','Алина')
person('evelina','Эвелина',3,'Дочь Анны','Племянница Дарьи','f',['anna','pavel'],'borisovy','Эвелина')
person('lera','Лера',3,'Дочь Анны','Племянница Дарьи','f',['anna','pavel'],'borisovy','Лера')
person('nikolay-k','Николай',2,'Сын Анны','Племянник Дарьи','m',['anna','pavel'],'borisovy','Николай')
person('yuri','Юрий Борисов',0,'Дедушка Дарьи','Дедушка Дарьи','m',['alexander','margarita'],'borisovy','Юрий Борисов')
person('nelli','Нелли',1,'Бабушка Дарьи','Бабушка Дарьи','f',[],'borisovy','Нелли')
person('natalya','Наталья',3,'Сестра Максима','Тётя Дарьи','f',['yuri','nelli'],'borisovy','Наталья')
person('nina','Нина',1,'Сестра Юрия','Двоюродная бабушка Дарьи','f',['alexander','margarita'],'borisovy','Нина')
person('alexander','Александр Борисов',2,'Муж Маргариты','Прадедушка Дарьи','m',[],'borisovy','Александр Васильевич Борисов')
person('margarita','Маргарита Зенгер',3,'род. 1906','Прабабушка Дарьи','f',['nikolay','neonila'])
person('nikolay','Николай Зенгер',2,'1875 — 1913','Прапрадедушка Дарьи','m',['leonid','anastasia'])
person('neonila','Неонила Доманн',1,'род. 1873','Прапрабабушка Дарьи','f',['eduard','olga'])
person('leonid','Пётр-Леонид Зенгер',0,'1844 — 1880-е','Прапрапрадедушка Дарьи','m',['karl'])
person('anastasia','Анастасия Тарасова',1,'Мать Николая','Прапрапрабабушка Дарьи','f',[],'leonid','Анастасия Лукинична Тарасова')
person('eduard','Эдуард Доманн',0,'Зубной врач','Прапрапрадедушка Дарьи','m',[],'olga','Эдуард Васильевич Доманн')
person('olga','Ольга Фланден',3,'Мать Неонилы','Прапрапрабабушка Дарьи','f',['ippolit'],'olga','Ольга Ипполитовна Фланден')
person('karl','Карл-Август Зенгер',0,'1800 или 1802 — 1872','Предок Дарьи в 6-м поколении','m',['peter'])
person('peter','Петер Зенгер',2,'1761 — 1806','Предок Дарьи в 7-м поколении','m',[])
person('ippolit','Ипполит Фланден',0,'род. около 1823','Предок Дарьи в 6-м поколении','m',['cezar'],'ippolit','Ипполит Цезаревич Фланден')
person('cezar','Цезарь Фланден',2,'умер до 1846','Предок Дарьи в 7-м поколении','m',[])
person('boris','Борис Зенгер',0,'род. 1877','Двоюродный прапрадедушка Дарьи','m',['leonid','anastasia'],'boris','Борис Леонидович Зенгер')
person('ludmila','Людмила Зенгер',1,'род. 1899','Двоюродная прабабушка Дарьи','f',['nikolay','neonila'],'nikolay','Людмила Зенгер')
person('boris-jr','Борис Зенгер',2,'род. 1901','Двоюродный прадедушка Дарьи','m',['nikolay','neonila'],'nikolay','Борис Николаевич Зенгер')
person('nikolay-jr','Николай Зенгер',2,'род. 1905','Двоюродный прадедушка Дарьи','m',['nikolay','neonila'],'margarita','Николай Николаевич Зенгер')
const spouses={nikolay:'neonila',leonid:'anastasia',eduard:'olga',margarita:'alexander',yuri:'nelli',darya:'roman',anna:'pavel',danil:'alina'}
for(const [a,b] of Object.entries(spouses))spouses[b]=a
// Строка под именем в карточке, когда общий рассказ не даёт годов самого человека.
const lives={olga:'в записях 1870–1916 годов',eduard:'умер между 1899 и 1901 годами',boris:'родился 24 июля 1877 года'}
// Карточки нынешней семьи: коротко о самом человеке, общий рассказ — ссылкой.
const about={
  darya:'От Дарьи на этом сайте считается родство. Её отец — Максим Борисов, сестра — Анна. Муж — Роман Борисов, дети — Алиса, Вячеслав и Алёна.',
  maxim:'Отец Дарьи и Анны, сын Юрия и Нелли Борисовых; сестра — Наталья. По рассказу семьи, Максима уже нет в живых.',
  nelli:'Жена дедушки Юры, мать Максима и Натальи.',
  natalya:'Дочь Юрия и Нелли Борисовых, сестра Максима — тётя Дарьи и Анны.',
  anna:'Сестра Дарьи. Муж — Павел Коломыц; Анна взяла его фамилию. Дети — Данил, Эвелина, Лера и Николай.',
  roman:'Муж Дарьи; он взял фамилию жены. Дети — Алиса, Вячеслав и Алёна.',
  pavel:'Муж Анны, сестры Дарьи. Дети — Данил, Эвелина, Лера и Николай.',
  alisa:'Дочь Дарьи и Романа Борисовых, родилась в 2008 году.',
  vyacheslav:'Сын Дарьи и Романа Борисовых, родился в 2012 году.',
  alyona:'Дочь Дарьи и Романа Борисовых, родилась в 2016 году.',
  danil:'Сын Анны и Павла, племянник Дарьи. Жена — Алина.',
  alina:'Жена Данила, племянника Дарьи.',
  evelina:'Дочь Анны и Павла, племянница Дарьи.',
  lera:'Дочь Анны и Павла, племянница Дарьи.',
  'nikolay-k':'Сын Анны и Павла, племянник Дарьи.'
}
// Люди, которых касается недоказанное звено «Маргарита Зенгер — Юрий Борисов».
const LINK_PEOPLE=['margarita','alexander','yuri','nina']
const cardNotes={
  ludmila:'Людмила — старшая сестра Маргариты. Ниже — рассказ об их отце, Николае Леонидовиче, и запись о её рождении.',
  'boris-jr':'Борис — брат Маргариты. Ниже — рассказ об их отце, Николае Леонидовиче, и запись о его рождении.',
  'nikolay-jr':'Рассказ о Николае начинается в разделе о брате Маргариты.',
  anastasia:'Ниже — рассказ о её муже, Петре-Леониде Зенгере, и их семье.'
}

const face = p => p.source==='borisovy'
  ? `<span aria-hidden="true" class="face letter">${p.name[0]}</span>`
  : `<span aria-hidden="true" class="face f${p.portrait}"></span>`
const map=$('map'), canvas=$('canvas')
let scale=1, base=1, dx=0, dy=0, graphWidth, graphHeight
let older=false, younger=false
const clamp=(v,min,max)=>Math.max(min,Math.min(v,max))
function paint() {
  const edgeX=Math.max(0,(graphWidth*scale-map.clientWidth)/2+18)
  dx=clamp(dx,-edgeX,edgeX)
  dy=clamp(dy,Math.min(0,map.clientHeight-graphHeight*scale-12),0)
  canvas.style.transform=`translate(${dx-graphWidth*scale/2}px,${dy}px) scale(${scale})`
  canvas.classList.toggle('overview',scale<.62)
  $('scale').textContent=Math.round(scale/base*100)+'%'
  $('less').disabled=scale<=minScale()
  $('more').disabled=scale>=base*2
}
const minScale=()=>Math.min(base*.65,(map.clientHeight-12)/graphHeight)
function magnify(next,x=0,y=map.clientHeight/2) {
  const ratio=clamp(next,minScale(),base*2)/scale
  dx=x-(x-dx)*ratio
  dy=y-(y-dy)*ratio
  scale*=ratio
  paint()
}
function draw(aim='start') {
  if (!map.clientWidth) return
  const short=map.clientHeight<442
  const narrow=map.clientWidth<700 || short
  const compact=narrow||map.clientWidth<1024
  const w=narrow?390:compact?780:1140, cw=compact?174:244, ch=compact?112:106
  const pitch=compact?156:166, mid=w/2, L=w/4, R=w-L
  const offset=compact?96:141
  const rows=[], lines=[]
  let y=older?2*pitch+60:60
  const highlighted=younger?'darya':'margarita'
  const wideWidth=compact?246:288
  function node(id,x,top,wide=false) {
    const p=people[id], width=wide?wideWidth:cw, mark=cards[p.source]
    rows.push(`<a href="#${id}" data-id="${id}" aria-label="${p.full}${p.kin?', '+p.kin:''}" class="node ${id===highlighted?'hero':''} ${wide?'wide':''}" style="top:${top}px;left:${x-width/2}px;width:${width}px;height:${ch}px">
      ${face(p)}<span class="bio"><strong>${p.name.replace(' ','<br>')}</strong><small>${p.detail}</small></span><i class="dot ${mark.status}" title="${mark.statusLabel}"></i></a>`)
  }
  // Полоска «+ супруг» под карточкой; линия к детям идёт ниже неё.
  const TAB=40
  function mateTab(mate,x,top,width=cw) {
    rows.push(`<a href="#${mate}" class="spouse" style="top:${top+ch-3}px;left:${x}px;width:${width}px">+ ${people[mate].name}</a>`)
  }
  // Линия от родителя (x, низ y1) к детям в следующем ряду (верх y2).
  function branchTo(x,kids,y1,y2,uncertain=false) {
    const joint=(y1+y2)/2, radius=9, [a,b]=[Math.min(...kids),Math.max(...kids)]
    const dash=uncertain?' stroke-dasharray="5 5"':''
    lines.push(`<path d="M${x} ${y1}V${joint}M${a} ${y2}V${joint+radius}q0 -${radius} ${radius} -${radius}H${b-radius}q${radius} 0 ${radius} ${radius}V${y2}"${dash}/>`)
    if(!uncertain) lines.push(`<circle cx="${x}" cy="${joint}" r="4"/>`)
  }
  function toggle(key,x,top,title,expanded) {
    rows.push(`<button class="branch" style="top:${top}px;left:${x}px" data-branch="${key}" aria-expanded="${expanded}">${icon((key==='older')!==expanded?'up':'down')}${title}</button>`)
  }
  function link(x1,x2,top,target,uncertain=false) {
    const joint=top+ch+(pitch-ch)/2
    const radius=9
    let d=`M${target} ${top+pitch}V${joint}`
    if(x1===x2) d+='V'+(top+ch)
    else d+=`M${x1} ${top+ch}V${joint-radius}q0 ${radius} ${radius} ${radius}H${x2-radius}q${radius} 0 ${radius} -${radius}V${top+ch}`
    lines.push(`<path d="${d}" ${uncertain?'stroke-dasharray="5 5"':''}/>`)
    if(!uncertain) lines.push(`<circle cx="${target}" cy="${joint}" r="4"/>`)
  }
  const kidHeight=44, kidGap=8
  function kid(id,left,top,width,mate=false) {
    const p=people[id]
    rows.push(`<a href="#${id}" data-id="${id}" aria-label="${p.full}, ${p.kin}" class="kid${mate?' mate':''}${width<cw?' half':''}" style="top:${top}px;left:${left}px;width:${width}px;height:${kidHeight}px"><strong>${mate?'+ ':''}${p.name}</strong>${p.detail.startsWith('род.')?`<small>${p.detail}</small>`:''}</a>`)
  }
  // Семья одним столбцом: человек, супруг на закладке и дети списком. Возвращает нижний край.
  function household(id,mate,kids,x,top) {
    node(id,x,top)
    mateTab(mate,x,top)
    const first=top+ch+56, step=kidHeight+kidGap, half=(cw-6)/2
    lines.push(`<path d="M${x} ${top+ch+38}V${first+(kids.length-1)*step}"/>`)
    kids.forEach((entry,i)=>{
      const [child,partner]=[].concat(entry)
      kid(child,x-cw/2,first+i*step,partner?half:cw)
      if(partner) kid(partner,x+3,first+i*step,half,true)
    })
    return first+kids.length*step-kidGap
  }
  function pair(a,b,top) {
    node(a,L,top);node(b,R,top);link(L,R,top,mid)
  }
  if(older) {
    for(const [x,first,second] of [[narrow?L:L-offset,'peter','karl'],[narrow?R:R+offset,'cezar','ippolit']]) {
      node(first,x,60);link(x,x,60,x)
      node(second,x,60+pitch);link(x,x,60+pitch,x)
    }
  }
  if (!narrow || older) {
    if(narrow) {
      // На телефоне пары располагаются в двух столбцах по ветвям.
      node('leonid',L,y);node('olga',R,y)
      for (const [x,id] of [[L,'anastasia'],[R,'eduard']]){
        rows.push(`<a href="#${id}" class="spouse" style="top:${y+ch-3}px;left:${x}px;width:${cw}px">+ ${people[id].name}</a>`)
        lines.push(`<path d="M${x} ${y+ch+40}v44"/>`)
      }
      y+=pitch+40
    } else {
      for(const [x,a,b] of [[L,'leonid','anastasia'],[R,'eduard','olga']]) {
        node(a,x-offset,y);node(b,x+offset,y);link(x-offset,x+offset,y,x)
      }
      y+=pitch
    }
  }
  toggle('older',mid,8,older?'Свернуть ветви':'Показать предков',older)
  pair('nikolay','neonila',y);y+=pitch
  node('margarita',mid,y,true)
  const focus=y
  let last=y+ch, family=0
  if(younger) {
    // Маргарита → Юрий и Нина: связь известна только по семейному древу, поэтому пунктир.
    mateTab('alexander',mid,y,wideWidth)
    branchTo(mid,[L,R],y+ch+TAB,y+pitch+TAB,true)
    y+=pitch+TAB
    node('yuri',L,y);mateTab('nelli',L,y);node('nina',R,y)
    branchTo(L,[L,R],y+ch+TAB,y+pitch+TAB)
    y+=pitch+TAB
    family=y
    node('maxim',L,y);node('natalya',R,y)
    branchTo(L,[L,R],y+ch,y+pitch)
    y+=pitch
    last=Math.max(household('anna','pavel',[['danil','alina'],'evelina','lera','nikolay-k'],L,y),
      household('darya','roman',['alisa','vyacheslav','alyona'],R,y))
  } else lines.push(`<path d="M${mid} ${last}v24" stroke-dasharray="4 4"/>`)
  toggle('younger',mid,last+24,younger?'К Маргарите':'К Дарье Борисовой',younger)
  graphWidth=w
  graphHeight=last+110
  canvas.className=compact?'narrow':''
  canvas.style.width=w+'px'
  canvas.style.height=graphHeight+'px'
  canvas.innerHTML=`<svg class="lines" width="${w}" height="${graphHeight}" aria-hidden="true">${lines.join('')}</svg>`+rows.join('')
  const minimum=short ? .58 : compact ? .84 : .77
  base=Math.min(map.clientWidth/w, compact ? 1.13 : 1.08, Math.max(minimum,(map.clientHeight-8)/((narrow?1:2)*pitch+60+ch+72)))
  scale=aim==='fit'?Math.min(base,(map.clientHeight-10)/graphHeight):base
  dx=0
  dy=aim==='family'?-(family-14)*scale:aim==='focus'?-(focus-pitch-60)*scale:0
  paint()
}
canvas.onclick=e=>{
  const key=e.target.closest('button')?.dataset.branch
  if(!key)return
  if(key==='older') older=!older
  if(key==='younger') younger=!younger
  draw(key==='older'?'start':younger?'family':'focus')
}
$('less').onclick=()=>magnify(scale-base*.15)
$('more').onclick=()=>magnify(scale+base*.15)
$('scale').onclick=()=>{older=false; younger=false;draw()}
$('fit').onclick=()=>{older=true;younger=true;draw('fit')}
new ResizeObserver(()=>requestAnimationFrame(()=>draw(younger?'family':'start'))).observe(map)
map.onwheel=e=>{
  e.preventDefault()
  if(e.ctrlKey||e.metaKey) magnify(scale*Math.exp(-e.deltaY*.01),e.clientX-map.clientWidth/2,e.clientY-map.getBoundingClientRect().top)
  else {dx-=e.deltaX;dy-=e.deltaY;paint()}
}
map.onkeydown=e=>{
  if(e.key==='+' || e.key==='-') magnify(scale+(e.key==='+'?1:-1)*base*.15)
  if(!e.key.startsWith('Arrow')) return
  e.preventDefault()
  dy+=(e.key==='ArrowDown'?-1:e.key==='ArrowUp'?1:0)*90
  dx+=(e.key==='ArrowRight'?-1:e.key==='ArrowLeft'?1:0)*90
  paint()
}
map.onfocusin=e=>{
  const item=e.target.closest('a,button')
  if(!item||!item.matches(':focus-visible'))return
  const r=item.getBoundingClientRect(), box=map.getBoundingClientRect()
  if(r.top<box.top||r.bottom>box.bottom||r.left<0||r.right>box.right){
    dy+=box.top+(box.height-r.height)/2-r.top;dx+=(box.width-r.width)/2-r.left;paint()
  }
}
function draggable(el,move) {
  let drag=null, moved=false
  el.onpointerdown=e=>{
    moved=false
    if(!e.isPrimary){drag=null;moved=true;return}
    if(e.button!==0)return
    drag={x:e.clientX,y:e.clientY,id:e.pointerId}
  }
  el.onpointermove=e=>{
    if(drag?.id!==e.pointerId||e.isPrimary===false)return
    const x=e.clientX-drag.x,y=e.clientY-drag.y
    if(!moved&&Math.hypot(x,y)<5)return
    el.setPointerCapture(e.pointerId)
    move(x,y);drag.x=e.clientX;drag.y=e.clientY;moved=true
  }
  el.onpointercancel=el.onpointerup=()=>{drag=null}
  el.ondragstart=e=>e.preventDefault()
  el.addEventListener('click',e=>{if(moved&&e.detail){e.preventDefault();e.stopPropagation()}moved=false},true)
}
draggable(map,(x,y)=>{dx+=x;dy+=y;paint()})
function pinch(el,change){
  let distance=0
  const measure=({touches:[a,b]})=>Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)
  el.addEventListener('touchstart',e=>{
    if(e.touches.length===2)distance=measure(e)
  },{passive:true})
  el.addEventListener('touchmove',e=>{
    if(e.touches.length!==2||!distance)return
    const [a,b]=e.touches, rect=el.getBoundingClientRect()
    const next=measure(e)
    if(next>0)change(next/distance,(a.clientX+b.clientX)/2-rect.left,(a.clientY+b.clientY)/2-rect.top)
    distance=next
  },{passive:true})
}
pinch(map,(ratio,x,y)=>magnify(scale*ratio,x-map.clientWidth/2,y))

const captions=[
  'Дворянская книга. Карл-Август Зенгер','Дворянская книга. Дети, внуки и правнуки','Венчание Леонида и Анастасии',
  'Рождение Ольги Зенгер','Рождение Николая Леонидовича Зенгера','Леонид Зенгер в числе поручителей',
  'Дом наследников провизора Зенгера','Опека над детьми Леонида','Венчание Николая и Неонилы',
  'Рождение Людмилы Зенгер','Смерть Николая Зенгера','Рождение Бориса Николаевича Зенгера',
  'Венчание Ипполита и Стефаниды','Крещение сына Ипполита Фландена','Рождение Ипполита Доманна',
  'Оглашение о браке Марии Доманн','Венчание сестёр Доманн','Венчание Зинаиды Доманн',
  'Рождение Неонилы Доманн','Рождение Маргариты Зенгер','Итоги за август в метрической книге',
  'Маргарита Зенгер в числе крёстных','Неонила (Леонила) Зенгер в числе крёстных','Рождение Николая Николаевича Зенгера',
  'Венчание Бориса Зенгера и Анны Барановой'
]
// Год самого документа, по номеру скана. Дворянская книга издана в 1914 году.
const scanYears=['1914','1914','1871','1874','1875','1880','около 1894','1884','1898','1899','1913','1901',
  '1846','1870','1871','1898','1898','1906','1873','1906','1906','1914','1914','1905','1908']
const scans=[]
const articles={}
for (const [id,card] of Object.entries(cards)) {
  const tpl=document.createElement('template')
  tpl.innerHTML=card.body
  const figures=[...tpl.content.querySelectorAll('figure')]
  const docs=figures.map(fig=>{
    const src=fig.querySelector('.scan').dataset.full
    const index=Number(src.match(/\d+/)[0])-1
    const caption=fig.querySelector('figcaption').textContent
    const name=captions[index]
    const kind=name.startsWith('Рождение')||name.startsWith('Крещение')?'Рождения':name.startsWith('Венчание')?'Венчания':'Другие'
    const year=scanYears[index]
    const scan={index,name,kind,src,thumb:fig.querySelector('img').getAttribute('src'),caption,id,year,sortYear:parseInt(year.replace(/\D+/g,''))}
    scans[index]=scan
    fig.remove()
    return scan
  })
  // docs — в порядке документа: на него опираются старые ссылки вида #margarita/doc0.
  articles[id]={docs,sorted:docs.slice().sort(byYear),html:tpl.innerHTML,text:tpl.content.textContent}
}
function byYear(a,b){return a.sortYear-b.sortYear||a.index-b.index}
const allScans=scans.slice().sort(byYear).map(s=>s.index+1)
const events=[
  ['1761','Петер Зенгер','Родился самый ранний известный по имени предок этой ветви Зенгеров.','peter'],
  ['1800 или 1802','Две даты рождения Карла-Августа','«Московский некрополь» и дворянская книга расходятся на два года.','karl'],
  ['1839','Аптека на Большой Полянке','Аптека получила название «Придворная».','karl'],
  ['1844','Пётр-Леонид Зенгер','2 июня родился сын Карла-Августа, прапрапрадедушка Дарьи. Дата — по дворянской книге.','leonid'],
  ['1846','Венчание Ипполита Фландена и Стефаниды Бриан','В записи о венчании названы родители жениха.','ippolit',13],
  ['1870','Потомственное дворянство','Карла-Августа наградили орденом Святого Владимира четвёртой степени.','karl',1],
  ['1871','Пётр-Леонид Зенгер и Анастасия Тарасова','19 мая провизор и дочь дворцового гренадера обвенчались.','leonid',3],
  ['1872','Смерть Карла-Августа и дворянская книга','17 марта умер Карл-Август Зенгер. В том же году род Зенгеров внесён в III часть «Родословной книги дворянства Московской губернии».','karl',1],
  ['1873','Неонила Доманн','13 сентября в семье зубного врача Эдуарда Доманна и Ольги Фланден родилась дочь.','neonila',19],
  ['1875','Николай Зенгер','Николай родился 3 августа. Через пять дней его крестили в Кадашах.','nikolay',5],
  ['1880–1884','Смерть Леонида Карловича','В августе 1880 года он ещё поручитель на свадьбе, а в феврале 1884-го над его детьми уже установлена опека.','leonid',8],
  ['1898','Две семейные ветви соединились','29 мая Николай Зенгер и Неонила Доманн обвенчались.','nikolay',9],
  ['1899','Людмила Зенгер','6 марта родилась старшая сестра Маргариты.','ludmila',10],
  ['1899–1901','Смерть Эдуарда Доманна','20 апреля 1899 года Эдуард Васильевич — крёстный внучки Людмилы, а в мае 1901-го Ольга Ипполитовна уже вдова.','eduard',12],
  ['1901','Борис Николаевич Зенгер','5 мая родился брат Маргариты.','boris-jr',12],
  ['1905','Николай Николаевич Зенгер','В книге сохранилась запись о рождении ещё одного брата Маргариты. Год — по описи архива: на листе он не вписан.','nikolay-jr',24],
  ['1906','Маргарита Зенгер','Родилась 1-го числа, скорее всего августа; 20 августа крещена. По семейному древу — прабабушка Дарьи.','margarita',20],
  ['1908','Зенгеры и Оленины','Борис Леонидович обвенчался с графиней Анной Барановой, урождённой Олениной.','boris',25],
  ['1910–1917','Адреса семьи в Москве','Где жили Зенгеры по справочникам «Вся Москва».','moskva'],
  ['1913','Смерть Николая Леонидовича','14 мая Николай Зенгер умер от воспаления лёгких. Ему было 37 лет.','nikolay',11],
  ['1914','Имя Маргариты в метрической книге','В апрельской записи Маргарита названа крёстной.','margarita',22],
  ['Без даты','Из Москвы на Урал','По рассказу семьи, Борисовы жили в Москве, их «раскулачили», и семья уехала на Урал начинать с нуля. Семейное древо — по всей видимости, работа бабушки Нины.','borisovy'],
  ['2008','Алиса','Родилась дочь Дарьи и Романа Борисовых.','alisa'],
  ['2012','Вячеслав','Родился сын Дарьи и Романа Борисовых.','vyacheslav'],
  ['2016','Алёна','Родилась дочь Дарьи и Романа Борисовых.','alyona']
]
// События со слов семьи: серая точка и фильтр «Рассказы семьи».
const isFamilyEvent=id=>id==='borisovy'||people[id]?.source==='borisovy'
const listLink=(id,title,sub='')=>`<a class="item" href="#${id}">${people[id]?face(people[id]):icon('book')}<span>${title}<small>${sub}</small></span>${icon('right')}</a>`
const thumb=s=>`<a class="thumb" href="#scan/${s.index+1}"><img loading="lazy" src="${s.thumb}" alt=""><small>${s.year}</small><span>${s.name}</span></a>`
function filters(id,choices,render) {
  const el=$(id)
  el.innerHTML=choices.map(name=>`<button>${name}</button>`).join('')
  function select(index){
    Array.from(el.children).forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index))
    render(index,choices[index])
  }
  Array.from(el.children).forEach((btn,i)=>btn.onclick=()=>select(i))
  select(0)
}
filters('types',['Все · '+scans.length,'Рождения','Венчания','Другие'],(i,kind)=>{
  $('gallery').innerHTML=allScans.map(n=>scans[n-1]).filter(s=>!i||s.kind===kind).map(thumb).join('')
})
filters('periods',['Все события','До 1900','С 1900','Рассказы семьи'],i=>{
  const fits=(year,id)=>!i||(i===3?isFamilyEvent(id):year!=='Без даты'&&i===(parseInt(year)<1900?1:2))
  $('timeline').innerHTML=events.filter(([year,,,id])=>fits(year,id))
    .map(([year,title,text,id,n])=>`<article${isFamilyEvent(id)?' class="fam"':''}><time>${year}</time><div><h3><a href="#${id}">${title} ${icon('right')}</a></h3><p>${text}</p>${n?`<a href="#scan/${n}" class="inline">${icon('book')} Смотреть документ</a>`:''}</div></article>`).join('')
})
for (const key of ['intro','tasks','words','sources']) $(key).innerHTML=archive[key]
$('essays').innerHTML=listLink('borisovy','Борисовы','По семейному древу и рассказам семьи')+
  listLink('karl','Аптека на Большой Полянке')+listLink('ippolit','Ковровая фабрика в Козлове')+
  listLink('boris','Борис Зенгер и графиня Анна Баранова')+listLink('moskva','Москва в адресных книгах')
const panel=$('panel'), paper=$('paper'), viewer=$('viewer')
const entries=Object.values(people)
const familyNote='Связь Юрия Борисова с Маргаритой Зенгер известна по семейному древу. Подтверждающего документа пока нет.'
const norm=v=>v.toLowerCase().replaceAll('ё','е')
const nicknames={юра:'юрий',даша:'дарья',слава:'вячеслав',наташа:'наталья',рита:'маргарита',коля:'николай',боря:'борис',
  паша:'павел',аня:'анна',макс:'максим',оля:'ольга',люда:'людмила',саша:'александр',лена:'алена',ника:'эвелина'}
// Одна опечатка в слове прощается только в подсказке «Может быть…», а не в выдаче.
function distance(a,b){
  let prev=Array.from({length:b.length+1},(_,i)=>i)
  for(let i=1;i<=a.length;i++){
    const row=[i]
    for(let j=1;j<=b.length;j++)row[j]=Math.min(prev[j]+1,row[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1))
    prev=row
  }
  return prev[b.length]
}
let query=''
function lookup(words,loose) {
  // Без точного совпадения отбрасываем окончание: «Баранова» найдёт «Барановой».
  const fits=(text,word)=>text.includes(word)||(loose&&word.length>=5&&text.includes(word.slice(0,word.length>=7?-2:-1)))
  const match=str=>{const text=norm(str);return words.every(word=>fits(text,word))}
  const persons=entries.filter(p=>match([p.name,p.full,p.kin,p.detail,p.source==='borisovy'?'Борисовы':''].join(' ')))
  const texts=Object.keys(articles).filter(id=>!persons.some(p=>p.id===id)&&match(cards[id].title+' '+articles[id].text))
  const docs=scans.filter(s=>match(s.name+' '+s.year+' '+s.caption))
  return {persons,texts,docs,total:persons.length+texts.length+docs.length}
}
function search() {
  const words=norm(query).trim().split(/\s+/).filter(Boolean).map(word=>nicknames[word]||word)
  if(!words.length){
    $('hits').textContent='Все люди архива · '+entries.length
    $('results').innerHTML=entries.map(p=>listLink(p.id,p.full,p.kin)).join('')
    return
  }
  let found=lookup(words,false)
  if(!found.total)found=lookup(words,true)
  const {persons,texts,docs,total}=found
  let hint='Ничего не найдено. Попробуйте фамилию или год.'
  if(!total){
    const guesses=entries.filter(p=>norm(p.full).split(/[\s-]+/).some(part=>words.some(word=>word.length>=4&&distance(word,part)===1)))
    if(guesses.length)hint='Может быть, вы искали:'
    $('results').innerHTML=guesses.map(p=>listLink(p.id,p.full,p.kin)).join('')
  }
  $('hits').textContent=total?'Найдено '+total:hint
  if(!total)return
  $('results').innerHTML=persons.map(p=>listLink(p.id,p.full,p.kin)).join('')+
    (texts.length?'<h3>В рассказах</h3>'+texts.map(id=>listLink(id,cards[id].title,'Рассказ')).join(''):'')+
    (docs.length?'<h3>В документах</h3>'+docs.map(s=>listLink('scan/'+(s.index+1),s.name,s.year)).join(''):'')
}
function find() {
  paper.innerHTML='<h2 id="panelTitle">Поиск по архиву</h2><input id="query" type="search" aria-label="Поиск по архиву" placeholder="Имя, родство, место или год"><p id="hits" role="status"></p><div id="results"></div>'
  $('query').value=query
  $('query').oninput=e=>{query=e.target.value;search()}
  search()
  $('query').focus()
}
function guide(){
  paper.innerHTML=`<h2 id="panelTitle">Как читать древо</h2><div class="prose">
    <p>В центре — Маргарита Зенгер, прабабушка Дарьи по семейному древу. Над ней — её родители; кнопка «Показать предков» откроет старшие поколения. Кнопка «К Дарье Борисовой» раскроет младшие — до Дарьи, её сестры Анны и их детей.</p>
    <p>Нажмите на имя — откроется рассказ о человеке, его родные и документы. Строка «+ имя» под карточкой — муж или жена.</p>
    <p>Родство везде указано относительно Дарьи. Поколения считаются от неё: родители — первое, бабушки и дедушки — второе, прадедушки — третье.</p>
    <p>Точка в углу карточки показывает, откуда сведения:</p>
    <ul class="legend">
      <li><i class="dot doc"></i>зелёная — подлинная запись церковной книги;</li>
      <li><i class="dot pub"></i>жёлтая — печатный источник: дворянская книга, справочник, статья;</li>
      <li><i class="dot fam"></i>серая — семейное древо и рассказы семьи.</li>
    </ul>
    <p>Перетаскивайте схему пальцем или мышью. Разведите два пальца, чтобы увеличить её. Кнопка ${icon('fit')} показывает все поколения, а нажатие на процент возвращает исходный вид.</p>
    <p class="note">${familyNote} Этот переход отмечен пунктиром.</p>
    <p>Силуэты условны. Пейзаж — современная иллюстрация.</p>
    <a class="primary" href="#search">${icon('search')} Найти человека</a></div>`
}
// Путь от Дарьи вверх до прямого предка; для остальных — null.
function lineFromDarya(id,from='darya',path=['darya']) {
  if(from===id)return path
  for(const parent of people[from].parents){
    const found=lineFromDarya(id,parent,[...path,parent])
    if(found)return found
  }
  return null
}
const role=(x,m,f)=>x.sex==='m'?m:f
function relativesOf(id) {
  const p=people[id]
  if(!p)return []
  const children=entries.filter(x=>x.parents.includes(id))
  const siblings=entries.filter(x=>x.id!==id&&x.parents.some(parent=>p.parents.includes(parent)))
  return [
    ...p.parents.map(x=>[people[x],role(people[x],'Отец','Мать')]),
    ...(spouses[id]?[[people[spouses[id]],role(people[spouses[id]],'Муж','Жена')]]:[]),
    ...siblings.map(x=>[x,role(x,'Брат','Сестра')]),
    ...children.map(x=>[x,role(x,'Сын','Дочь')])
  ]
}
const canShare=()=>!!navigator.share&&matchMedia('(pointer:coarse)').matches
function showPerson(id) {
  const p=people[id], src=p?.source||id, card=cards[src], {html,sorted:docs}=articles[src]
  const line=p&&id!=='darya'?lineFromDarya(id):null
  const link=x=>`<a href="#${x}">${people[x].name}</a>`
  const kin=line?`<div class="kin">Линия от Дарьи: ${line.slice(0,-1).map(link).join(' → ')} → <b>${p.name}</b></div>`:''
  const short=Object.hasOwn(about,id)
  const note=LINK_PEOPLE.includes(id)||id==='borisovy'
  const extra=cardNotes[id]
  const relatives=relativesOf(id)
  const label=short?'Со слов семьи':card.statusLabel
  const body=short
    ? `<p>${about[id]}</p><a class="inline" href="#borisovy">${icon('book')} История семьи Борисовых</a>`
    : `${p&&src!==id?`<h3>${src==='borisovy'?'Из рассказов о Борисовых':card.title}</h3>`:''}
    ${extra?'<p>'+extra+'</p>':''}
    <article class="prose">${html}</article>`
  paper.innerHTML=`<div class="identity">${p?face(p):''}<div>
    ${p?.kin?`<small>${p.kin}</small>`:''}<h2 id="panelTitle">${p?.full||card.title}</h2>
    <p>${lives[id]||(src===id?card.years:p?.detail||'')}</p></div></div>
    <div class="mark ${card.status}">${label}</div>
    ${kin}
    <div class="actions">
      ${docs.length&&!short?`<button id="jump">${icon('book')} Документы · ${docs.length}</button>`:''}
      <button id="share">${icon('link')} ${canShare()?'Поделиться':'Скопировать ссылку'}</button>
    </div><div id="shareResult" role="status"></div>
    ${note?`<p class="note">${familyNote}</p>`:''}
    ${body}
    ${docs.length&&!short?`<h3 id="originals">Документы</h3><div class="related">${docs.map(thumb).join('')}</div>`:''}
    ${relatives.length?'<h3>Родные</h3>'+relatives.map(([x,r])=>listLink(x.id,x.full,r+(x.kin&&id!=='darya'?' · '+x.kin:''))).join(''):''}
    <a class="primary" href="#add/${id}">${icon('feather')} Дополнить историю</a>`
  if(docs.length&&!short)$('jump').onclick=()=>$('originals').scrollIntoView()
  $('share').onclick=()=>{
    if(canShare())navigator.share({title:(p?.full||card.title)+' — родословная',url:location.href}).catch(()=>{})
    else copy(location.href,$('shareResult'),'Ссылка скопирована'+(location.protocol==='file:'?' и работает только на этом компьютере.':'.'))
  }
}
async function copy(value,box,ok) {
  try {
    await navigator.clipboard.writeText(value)
    box.textContent=ok
  } catch {
    const field=document.createElement('textarea')
    box.textContent='Выделенный текст можно скопировать вручную.'
    field.value=value
    field.readOnly=true
    box.append(field)
    field.select()
  }
}
// Черновик живёт до закрытия вкладки, чтобы обновление страницы его не стирало.
const drafts={
  get:id=>{try{return JSON.parse(sessionStorage.getItem('draft:'+id))}catch{return null}},
  set:(id,form)=>{try{sessionStorage.setItem('draft:'+id,JSON.stringify([...new FormData(form)]))}catch{}}
}
function add(id){
  const name=people[id]?.full||cards[id].title
  paper.innerHTML=`<h2 id="panelTitle">Дополнить историю</h2><h3>${name}</h3>
    <p class="note">Заметили, что что-то не так, или знаете больше? Просто напишите Дарье — как вам удобно. Фотографии документов и снимков присылайте ей же. Ниже можно заранее набросать текст и скопировать его в сообщение.</p>
    <form><label>Ваше имя и родство<input name="author" autocomplete="name"></label>
    <label>Что добавить или исправить<textarea name="story" required rows="5"></textarea></label>
    <label>Как с вами связаться (по желанию)<input name="contact"></label>
    <button class="primary">Скопировать текст</button><div id="copied" role="status"></div></form>`
  const form=paper.querySelector('form')
  for(const [key,value] of drafts.get(id)||[])if(form.elements[key])form.elements[key].value=value
  form.oninput=()=>{drafts.set(id,form);$('copied').textContent=''}
  form.onsubmit=e=>{
    e.preventDefault()
    const {author,story,contact}=Object.fromEntries(new FormData(form))
    if(!story.trim()){$('copied').textContent='Напишите, что хотите добавить.';return}
    copy([name,author,story,contact].filter(Boolean).join('\n\n'),$('copied'),'Текст скопирован. Отправьте его Дарье.')
  }
}

const stage=$('stage'), image=$('image')
let zoom=1, number=0
function resizeImage(next,px=stage.clientWidth/2,py=stage.clientHeight/2) {
  const x=(stage.scrollLeft+px)/stage.scrollWidth
  const y=(stage.scrollTop+py)/stage.scrollHeight
  zoom=clamp(next,1,6)
  $('out').disabled=zoom<=1
  $('in').disabled=zoom>=6
  if(!image.naturalWidth)return
  const ratio=Math.min(stage.clientWidth/image.naturalWidth,stage.clientHeight/image.naturalHeight)
  image.style.width=Math.floor(image.naturalWidth*ratio*zoom)+'px'
  stage.scrollLeft=stage.scrollWidth*x-px
  stage.scrollTop=stage.scrollHeight*y-py
}
// Из карточки человека листаются только его документы, иначе — все по годам.
let group=allScans
const scanState=$('scanState')
function loaded(){
  image.classList.remove('loading')
  scanState.hidden=true
  resizeImage(zoom)
}
function failed(){
  scanState.hidden=false
  scanState.innerHTML='Скан не загрузился. Проверьте связь. <button id="retry">Повторить</button>'
  $('retry').onclick=()=>{
    scanState.textContent='Загружается…'
    image.src=scans[number-1].src+'?r='+Date.now()
  }
}
function showScan(n){
  number=n
  const s=scans[n-1]
  if(!group.includes(n))group=allScans
  $('counter').textContent=(group.indexOf(n)+1)+' из '+group.length
  $('caption').textContent=s.caption
  zoom=1
  image.alt=s.name
  image.onload=loaded
  image.onerror=failed
  if(image.getAttribute('src')!==s.src||!image.complete||!image.naturalWidth){
    image.classList.add('loading')
    scanState.hidden=false
    scanState.textContent='Загружается…'
    image.src=s.src
  }
  if(!viewer.open){
    viewer.showModal()
    // Окно само ставит фокус на первую кнопку «‹» с рамкой; переносим его на скан.
    stage.tabIndex=-1
    stage.focus({preventScroll:true})
  }
  resizeImage(1)
}
function turn(step) {
  const n=group[(group.indexOf(number)+step+group.length)%group.length]
  history.replaceState(history.state,'','#scan/'+n)
  showScan(n)
}
$('prev').onclick=()=>turn(-1)
$('next').onclick=()=>turn(1)
$('out').onclick=()=>resizeImage(zoom/1.6)
$('in').onclick=()=>resizeImage(zoom*1.6)
$('reset').onclick=()=>resizeImage(1)
image.onclick=e=>{
  const box=stage.getBoundingClientRect()
  resizeImage(zoom===1?2.5:1,e.clientX-box.left,e.clientY-box.top)
}
draggable(stage,(x,y)=>stage.scrollBy(-x,-y))
pinch(stage,(ratio,x,y)=>resizeImage(zoom*ratio,x,y))
new ResizeObserver(()=>requestAnimationFrame(()=>{if(viewer.open)resizeImage(zoom)})).observe(stage)

const pages=['tree','docs','story','about']
const isPerson=id=>Object.hasOwn(people,id)||Object.hasOwn(cards,id)
let current='', page='', lastPanel=''
function route(){
  let raw=location.hash.slice(1)
  const [legacyId,sub]=raw.split('/')
  if(Object.hasOwn(articles,legacyId)&&sub){
    if(sub==='add')raw='add/'+legacyId
    const doc=/^doc(\d+)$/.exec(sub)
    const oldScan=doc&&articles[legacyId].docs[Number(doc[1])]
    if(oldScan)raw='scan/'+(oldScan.index+1)
    if(raw!==location.hash.slice(1))history.replaceState(history.state,'','#'+raw)
  }
  const [id,arg]=raw.split('/')
  const scan=id==='scan'&&scans[Number(arg)-1]
  const personal=isPerson(id)
  const modal=personal||['search','guide'].includes(id)||(id==='add'&&isPerson(arg))
  const next=pages.includes(id)?id:(modal||scan?history.state?.page||'tree':'tree')
  if(!scan&&viewer.open)viewer.close()
  if(!modal&&!(scan&&history.state?.fromPanel)){
    if(panel.open)panel.close()
    lastPanel=''
  }
  if(page!==next){
    page=next
    for(const key of pages){
      $('page-'+key).hidden=key!==page
      const link=document.querySelector('nav a[href="#'+key+'"]')
      if(key===page)link.setAttribute('aria-current','page')
      else link.removeAttribute('aria-current')
    }
    window.scrollTo(0,0)
    if(page==='tree')draw()
  }
  current=raw
  if(scan){
    const owner=history.state?.fromPanel&&lastPanel?(people[lastPanel]?.source||lastPanel):''
    const own=Object.hasOwn(articles,owner)?articles[owner].sorted.map(s=>s.index+1):[]
    group=own.includes(Number(arg))?own:allScans
    showScan(Number(arg))
  }
  else if(modal){
    if(!panel.open)panel.showModal()
    if(lastPanel===raw)return
    lastPanel=raw
    $('back').hidden=!history.state?.fromPanel
    panel.querySelector('.close').focus()
    if(id==='guide')guide()
    else if(id==='search')find()
    else if(id==='add')add(arg)
    else showPerson(id)
    // Фокус — на заголовок, а не на «Закрыть»: иначе кнопка открывается с рамкой, будто уже нажата.
    if(id!=='search'){
      const title=$('panelTitle')
      title.tabIndex=-1
      title.focus({preventScroll:true})
    }
    paper.scrollTop=history.state?.position||0
  }
}
function go(hash) {
  if(hash===current||(!current&&hash==='tree')){if(hash==='tree')$('scale').click();else window.scrollTo(0,0);return}
  if(panel.open&&paper.scrollTop!==(history.state?.position||0)){
    history.replaceState({...history.state,position:paper.scrollTop},'')
  }
  const state=pages.includes(hash)?{}:{page,fromPanel:panel.open,depth:(history.state?.depth||0)+1,
    direct:history.state?.direct||(!history.state?.depth&&panel.open)}
  history.pushState(state,'','#'+hash)
  route()
}
function closeLayer(all=false){
  if(all&&history.state?.direct){
    history.replaceState({},'','#'+page)
    route()
  }else if(history.state?.depth){
    history.go(all?-history.state.depth:-1)
  }
  else {
    history.replaceState({},'','#'+page)
    route()
  }
}
document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]')
  if(!link||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  go(link.getAttribute('href').slice(1))
})
$('guide').onclick=()=>go('guide')
$('back').onclick=()=>closeLayer()
for(const dialog of [panel,viewer]){
  dialog.querySelector('.close').onclick=()=>closeLayer(dialog===panel)
  dialog.oncancel=e=>{e.preventDefault();closeLayer()}
  dialog.onclick=e=>{
    if(e.target!==dialog)return
    const box=dialog.getBoundingClientRect()
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)closeLayer(dialog===panel)
  }
}
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return
  if(viewer.open){
    if(e.key==='ArrowLeft')turn(-1)
    if(e.key==='ArrowRight')turn(1)
    if(e.key==='+'||e.key==='-')resizeImage(e.key==='+'?zoom*1.6:zoom/1.6)
  }else if(!panel.open&&e.code==='Slash'){e.preventDefault();go('search')}
})
window.addEventListener('popstate',route)
route()
