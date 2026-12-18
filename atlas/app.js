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

// Родство указывается относительно Дарьи. Несколько человек могут иметь общий рассказ.
const people = {}
function person(id, name, portrait, detail, kin, child, source=id, full) {
  people[id] = {id, name, portrait, detail, kin, child, source, full:full || cards[source].title}
}
person('darya','Дарья Борисова',3,'','Дарья','','borisovy','Дарья Борисова')
person('maxim','Максим Борисов',2,'Отец Дарьи','Отец','darya','borisovy','Максим Борисов')
person('anna','Анна Коломыц',3,'Сестра Дарьи','Сестра','darya','borisovy','Анна Коломыц')
person('roman','Роман Борисов',2,'Муж Дарьи','Муж','darya','borisovy','Роман Борисов')
person('alisa','Алиса',3,'род. 2008','Дочь','darya','borisovy','Алиса')
person('vyacheslav','Вячеслав',2,'род. 2012','Сын','darya','borisovy','Вячеслав')
person('alyona','Алёна',3,'род. 2016','Дочь','darya','borisovy','Алёна')
person('pavel','Павел Коломыц',2,'Муж Анны','Муж сестры','anna','borisovy','Павел Коломыц')
person('danil','Данил',2,'Сын Анны','Племянник','anna','borisovy','Данил')
person('alina','Алина',3,'Жена Данила','Жена племянника','danil','borisovy','Алина')
person('evelina','Эвелина',3,'Дочь Анны','Племянница','anna','borisovy','Эвелина')
person('lera','Лера',3,'Дочь Анны','Племянница','anna','borisovy','Лера')
person('nikolay-k','Николай',2,'Сын Анны','Племянник','anna','borisovy','Николай')
person('yuri','Юрий Борисов',0,'Дедушка Дарьи','Дедушка','maxim','borisovy','Юрий Борисов')
person('nelli','Нелли',1,'Бабушка Дарьи','Бабушка','maxim','borisovy','Нелли')
person('natalya','Наталья',3,'Сестра Максима','Тётя','maxim','borisovy','Наталья')
person('nina','Нина',1,'Сестра Юрия','Двоюродная бабушка','yuri','borisovy','Нина')
person('alexander','Александр Борисов',2,'Прадедушка','Прадедушка','yuri','borisovy','Александр Васильевич Борисов')
person('margarita','Маргарита Зенгер',3,'род. 1906','Прабабушка','yuri')
person('nikolay','Николай Зенгер',2,'1875 — 1913','Прапрадедушка','margarita')
person('neonila','Неонила Доманн',1,'род. 1873','Прапрабабушка','margarita')
person('leonid','Пётр-Леонид Зенгер',0,'род. 1844','Отец Николая','nikolay')
person('anastasia','Анастасия Тарасова',1,'Мать Николая','Мать Николая','nikolay','leonid','Анастасия Лукинична Тарасова')
person('eduard','Эдуард Доманн',0,'Зубной врач','Отец Неонилы','neonila','olga','Эдуард Васильевич Доманн')
person('olga','Ольга Фланден',3,'Мать Неонилы','Мать Неонилы','neonila','olga','Ольга Ипполитовна Фланден')
person('karl','Карл-Август Зенгер',0,'1800 или 1802 — 1872','Отец Петра-Леонида','leonid')
person('peter','Петер Зенгер',2,'1761 — 1806','Отец Карла-Августа','karl')
person('ippolit','Ипполит Фланден',0,'род. около 1823','Отец Ольги','olga','ippolit','Ипполит Цезаревич Фланден')
person('cezar','Цезарь Фланден',2,'умер до 1846','Отец Ипполита','ippolit')
person('boris','Борис Зенгер',0,'род. 1877','Брат Николая Леонидовича','nikolay','boris','Борис Леонидович Зенгер')
person('ludmila','Людмила Зенгер',1,'род. 1899','Сестра Маргариты','margarita','nikolay','Людмила Зенгер')
person('boris-jr','Борис Зенгер',2,'род. 1901','Брат Маргариты','margarita','nikolay','Борис Николаевич Зенгер')
person('nikolay-jr','Николай Зенгер',2,'род. 1905','Брат Маргариты','margarita','margarita','Николай Николаевич Зенгер')

const face = p => `<span aria-hidden="true" class="face f${p.portrait}"></span>`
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
  const highlighted='margarita'
  function node(id,x,top,wide=false) {
    const p=people[id], width=wide?(compact?246:288):cw
    rows.push(`<a href="#${id}" data-id="${id}" aria-label="${p.full}, ${p.kin}" class="node ${id===highlighted?'hero':''} ${wide?'wide':''}" style="top:${top}px;left:${x-width/2}px;width:${width}px;height:${ch}px">
      ${face(p)}<span class="bio"><strong>${p.name.replace(' ','<br>')}</strong><small>${p.detail}</small></span></a>`)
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
  // Одна линия от родителя расходится к двум детям в следующем ряду.
  function fork(from,a,b,top) {
    const joint=top+ch+(pitch-ch)/2, radius=9
    lines.push(`<path d="M${from} ${top+ch}V${joint}M${a} ${top+pitch}V${joint+radius}q0 -${radius} ${radius} -${radius}H${b-radius}q${radius} 0 ${radius} ${radius}V${top+pitch}"/>`)
    lines.push(`<circle cx="${from}" cy="${joint}" r="4"/>`)
  }
  const kidHeight=44, kidGap=8
  function kid(id,left,top,width,mate=false) {
    const p=people[id]
    rows.push(`<a href="#${id}" data-id="${id}" aria-label="${p.full}, ${p.kin}" class="kid${mate?' mate':''}${width<cw?' half':''}" style="top:${top}px;left:${left}px;width:${width}px;height:${kidHeight}px"><strong>${mate?'+ ':''}${p.name}</strong>${p.detail.startsWith('род.')?`<small>${p.detail}</small>`:''}</a>`)
  }
  // Семья одним столбцом: человек, супруг на закладке и дети списком. Возвращает нижний край.
  function household(id,mate,kids,x,top) {
    node(id,x,top)
    rows.push(`<a href="#${mate}" class="spouse" style="top:${top+ch-3}px;left:${x}px;width:${cw}px">+ ${people[mate].name}</a>`)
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
    link(mid,mid,y,mid,true)
    y+=pitch
    node('yuri',mid,y,true)
    link(mid,mid,y,mid)
    y+=pitch
    node('maxim',mid,y,true)
    fork(mid,L,R,y)
    y+=pitch
    family=y
    last=Math.max(household('anna','pavel',[['danil','alina'],'evelina','lera','nikolay-k'],L,y),
      household('darya','roman',['alisa','vyacheslav','alyona'],R,y))
  } else lines.push(`<path d="M${mid} ${last}v24" stroke-dasharray="4 4"/>`)
  toggle('younger',mid,last+24,younger?'К Маргарите':'К Дарье Борисовой',younger)
  graphWidth=w
  graphHeight=last+72
  canvas.className=compact?'narrow':''
  canvas.style.width=w+'px'
  canvas.style.height=graphHeight+'px'
  canvas.innerHTML=`<svg class="lines" width="${w}" height="${graphHeight}" aria-hidden="true">${lines.join('')}</svg>`+rows.join('')
  const minimum=short ? .58 : compact ? .84 : .77
  base=Math.min(map.clientWidth/w, compact ? 1.13 : 1.08, Math.max(minimum,(map.clientHeight-8)/((narrow?1:2)*pitch+60+ch+72)))
  scale=aim==='fit'?Math.min(base,(map.clientHeight-10)/graphHeight):base
  dx=0
  dy=aim==='family'?-(family-pitch*.45)*scale:aim==='focus'?-(focus-pitch-60)*scale:0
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
  'Дворянская книга. Карл-Август Зенгер','Дворянская книга. Четыре поколения','Венчание Леонида и Анастасии',
  'Рождение Ольги Зенгер','Рождение Николая Зенгера','Леонид Зенгер в числе поручителей',
  'Дом наследников провизора Зенгера','Опека над детьми Леонида','Венчание Николая и Неонилы',
  'Рождение Людмилы Зенгер','Смерть Николая Зенгера','Рождение Бориса Зенгера',
  'Венчание Ипполита и Стефаниды','Крещение сына Ипполита Фландена','Рождение Ипполита Доманна',
  'Оглашение о браке Марии Доманн','Венчание сестёр Доманн','Венчание Зинаиды Доманн',
  'Рождение Неонилы Доманн','Рождение Маргариты Зенгер','Итоги за август в метрической книге',
  'Маргарита Зенгер в числе крёстных','Леонила Зенгер в числе крёстных','Рождение Николая Николаевича Зенгера',
  'Венчание Бориса Зенгера и Анны Барановой'
]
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
    const scan={index,name,kind,src,thumb:fig.querySelector('img').getAttribute('src'),caption,id}
    scans[index]=scan
    fig.remove()
    return scan
  })
  articles[id]={docs,html:tpl.innerHTML,text:tpl.content.textContent}
}
const events=[
  ['1761','Петер Зенгер','Родился самый ранний известный по имени предок этой ветви Зенгеров.','peter'],
  ['1800 или 1802','Две даты рождения Карла-Августа','«Московский некрополь» и дворянская книга расходятся на два года.','karl'],
  ['1839','Аптека на Большой Полянке','Аптека получила название «Придворная».','karl'],
  ['1846','Венчание Ипполита Фландена и Стефаниды Бриан','В записи о венчании названы родители жениха.','ippolit',13],
  ['1870','Потомственное дворянство','Карла-Августа наградили орденом Святого Владимира четвёртой степени.','karl',1],
  ['1871','Пётр-Леонид Зенгер и Анастасия Тарасова','19 мая провизор и дочь дворцового гренадера обвенчались.','leonid',3],
  ['1873','Неонила Доманн','13 сентября в семье зубного врача Эдуарда Доманна и Ольги Фланден родилась дочь.','neonila',19],
  ['1875','Николай Зенгер','Николай родился 3 августа. Через пять дней его крестили в Кадашах.','nikolay',5],
  ['1898','Две семейные ветви соединились','29 мая Николай Зенгер и Неонила Доманн обвенчались.','nikolay',9],
  ['1899','Людмила Зенгер','6 марта родилась старшая сестра Маргариты.','ludmila',10],
  ['1901','Борис Зенгер','5 мая родился брат Маргариты.','boris-jr',12],
  ['1905','Николай Николаевич Зенгер','В книге сохранилась запись о рождении ещё одного брата Маргариты.','nikolay-jr',24],
  ['1906','Маргарита Зенгер','20 августа в Козлове крестили прабабушку Дарьи по семейному древу.','margarita',20],
  ['1908','Зенгеры и Оленины','Борис Леонидович обвенчался с графиней Анной Барановой, урождённой Олениной.','boris',25],
  ['1910–1917','Адреса семьи в Москве','Где жили Зенгеры по справочникам «Вся Москва».','moskva'],
  ['1913','Смерть Николая Леонидовича','14 мая Николай Зенгер умер от воспаления лёгких. Ему было 37 лет.','nikolay',11],
  ['1914','Имя Маргариты в метрической книге','В апрельской записи Маргарита названа крёстной.','margarita',22],
  ['Без даты','Из Москвы на Урал','Рассказ семьи о переезде Борисовых и древе, которое собирала Нина.','borisovy']
]
const listLink=(id,title,sub='')=>`<a class="item" href="#${id}">${people[id]?face(people[id]):icon('book')}<span>${title}<small>${sub}</small></span>${icon('right')}</a>`
const thumb=s=>`<a class="thumb" href="#scan/${s.index+1}"><img loading="lazy" src="${s.thumb}" alt=""><span>${s.name}</span></a>`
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
  $('gallery').innerHTML=scans.filter(s=>!i||s.kind===kind).map(thumb).join('')
})
filters('periods',['Все события','До 1900','С 1900','Рассказы семьи'],i=>{
  $('timeline').innerHTML=events.filter(([year])=>!i||i===(year==='Без даты'?3:parseInt(year)<1900?1:2))
    .map(([year,title,text,id,n])=>`<article><time>${year}</time><div><h3><a href="#${id}">${title} ${icon('right')}</a></h3><p>${text}</p>${n?`<a href="#scan/${n}" class="inline">${icon('book')} Смотреть документ</a>`:''}</div></article>`).join('')
})
for (const key of ['intro','tasks','words','sources']) $(key).innerHTML=archive[key]
$('essays').innerHTML=listLink('borisovy','Борисовы','По семейному древу и рассказам семьи')+
  listLink('karl','Аптека на Большой Полянке')+listLink('ippolit','Ковровая фабрика в Козлове')+
  listLink('boris','Борис Зенгер и графиня Анна Баранова')+listLink('moskva','Москва в адресных книгах')
const panel=$('panel'), paper=$('paper'), viewer=$('viewer')
const entries=Object.values(people)
const familyNote='Связь Юрия Борисова с Маргаритой Зенгер известна по семейному древу. Подтверждающего документа пока нет.'
const norm=v=>v.toLowerCase().replaceAll('ё','е')
let query=''
function search() {
  const q=norm(query).trim().split(/\s+/)
  const match=str=>q.every(word=>norm(str).includes(word))
  const persons=entries.filter(p=>match([p.name,p.full,p.kin,p.detail,p.source==='borisovy'?'Борисовы':''].join(' ')))
  const texts=query.trim()?Object.keys(articles).filter(id=>match(cards[id].title+' '+articles[id].text)): []
  const docs=query.trim()?scans.filter(s=>match(s.name+' '+s.caption)):[]
  $('hits').textContent=persons.length+texts.length+docs.length?'Найдено '+(persons.length+texts.length+docs.length):'Ничего не найдено. Попробуйте фамилию или год.'
  $('results').innerHTML=persons.map(p=>listLink(p.id,p.full,p.kin)).join('')+
    (texts.length?'<h3>В рассказах</h3>'+texts.map(id=>listLink(id,cards[id].title)).join(''):'')+
    (docs.length?'<h3>В документах</h3>'+docs.map(s=>listLink('scan/'+(s.index+1),s.name)).join(''):'')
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
    <p>В центре — Маргарита Зенгер, прабабушка Дарьи по семейному древу. Выше расположены её родители и их предки. Кнопка «К Дарье Борисовой» раскроет следующие поколения — до Дарьи, её сестры Анны и их детей.</p>
    <p>Выберите имя, чтобы прочитать историю, увидеть родственные связи и открыть документы. Братьев, сестёр и супругов можно найти в карточках и через поиск.</p>
    <p>Перетаскивайте схему пальцем или мышью. Разведите два пальца, чтобы увеличить её. Кнопка ${icon('fit')} показывает все поколения, а нажатие на процент возвращает исходный вид.</p>
    <p class="note">${familyNote} Этот переход отмечен пунктиром.</p>
    <p>В карточках указано, откуда взяты сведения о человеке. Силуэты условны. Пейзаж — современная иллюстрация.</p>
    <a class="primary" href="#search">${icon('search')} Найти человека</a></div>`
}
function trail(p) {
  const result=[]
  while(p){result.unshift(p);p=people[p.child]}
  return result
}
function showPerson(id) {
  const p=people[id], src=p?.source||id, card=cards[src], {html,docs}=articles[src]
  const path=trail(p)
  const spouses={nikolay:'neonila',neonila:'nikolay',leonid:'anastasia',anastasia:'leonid',olga:'eduard',eduard:'olga',margarita:'alexander',alexander:'margarita',yuri:'nelli',nelli:'yuri',
    darya:'roman',roman:'darya',anna:'pavel',pavel:'anna',danil:'alina',alina:'danil'}
  const relatives=entries.filter(x=>x.child===id || x.id===spouses[id])
  const link=x=>`<a href="#${x.id}">${x.name}</a>`
  const kin=path.length>1?`<div class="kin">${path.slice(0,-1).map(link).join(' → ')} → <b>${p.name}</b></div>`:''
  const isFamily=src==='borisovy'
  const note=path.some(x=>x.id==='margarita')||isFamily
  const extra=id==='nikolay-jr'?'Рассказ о Николае начинается в разделе о брате Маргариты.':null
  paper.innerHTML=`<div class="identity">${p?face(p):''}<div>
    ${p&&id!=='darya'?`<small>${p.kin}</small>`:''}<h2 id="panelTitle">${p?.full||card.title}</h2>
    <p>${src===id?card.years:p?.detail||''}</p></div></div>
    <div class="mark ${card.status}">${card.statusLabel}</div>
    ${kin}
    <div class="actions">
      ${docs.length?`<button id="jump">${icon('book')} Документы · ${docs.length}</button>`:''}
      <button id="share">${icon('link')} Скопировать ссылку</button>
    </div><div id="shareResult" role="status"></div>
    ${note?`<p class="note">${familyNote}</p>`:''}
    ${p&&src!==id?`<h3>${isFamily?'Из рассказов о Борисовых':card.title}</h3>`:''}
    ${extra?'<p>'+extra+'</p>':''}
    <article class="prose">${html}</article>
    ${docs.length?`<h3 id="originals">Документы</h3><div class="related">${docs.map(thumb).join('')}</div>`:''}
    ${relatives.length?'<h3>Родные</h3>'+relatives.map(x=>listLink(x.id,x.full,x.kin)).join(''):''}
    <a class="primary" href="#add/${id}">${icon('feather')} Дополнить историю</a>`
  if(docs.length)$('jump').onclick=()=>$('originals').scrollIntoView()
  $('share').onclick=()=>copy(location.href,$('shareResult'),'Ссылка скопирована'+(location.protocol==='file:'?' и работает только на этом компьютере.':'.'))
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
const drafts=new Map()
function add(id){
  const name=people[id]?.full||cards[id].title
  paper.innerHTML=`<h2 id="panelTitle">Дополнить историю</h2><h3>${name}</h3>
    <p class="note">Здесь можно подготовить текст для Романа. Сайт ничего не отправляет. Вставьте текст в сообщение и приложите фотографии отдельно.</p>
    <form><label>Ваше имя и родство<input name="author" autocomplete="name"></label>
    <label>Что добавить или исправить<textarea name="story" required rows="5"></textarea></label>
    <label>Как с вами связаться (по желанию)<input name="contact"></label>
    <button class="primary">Скопировать текст</button><div id="copied" role="status"></div></form>`
  const form=paper.querySelector('form')
  for(const [key,value] of drafts.get(id)||[])form.elements[key].value=value
  form.oninput=()=>{drafts.set(id,new FormData(form));$('copied').textContent=''}
  form.onsubmit=e=>{
    e.preventDefault()
    const {author,story,contact}=Object.fromEntries(new FormData(form))
    if(!story.trim()){$('copied').textContent='Напишите, что хотите добавить.';return}
    copy([name,author,story,contact].filter(Boolean).join('\n\n'),$('copied'),'Текст скопирован. Передайте его Роману.')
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
function showScan(n){
  number=n
  const s=scans[n-1]
  $('counter').textContent=n+' / '+scans.length
  $('caption').textContent=s.caption
  zoom=1
  image.alt=s.name
  image.onload=()=>resizeImage(zoom)
  image.src=s.src
  if(!viewer.open)viewer.showModal()
  resizeImage(1)
}
function turn(step) {
  const n=1+(number-1+step+scans.length)%scans.length
  history.replaceState(history.state,'','#scan/'+n)
  showScan(n)
}
$('prev').onclick=()=>turn(-1)
$('next').onclick=()=>turn(1)
$('out').onclick=()=>resizeImage(zoom/1.6)
$('in').onclick=()=>resizeImage(zoom*1.6)
$('reset').onclick=()=>resizeImage(1)
image.onclick=()=>resizeImage(zoom===1?2.5:1)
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
  if(scan)showScan(Number(arg))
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
