const{useState,useEffect,useRef}=React,html=htm.bind(React.createElement);
const IMG={
 "hero": "images/hero.jpg",
 "about": "images/about.jpg",
 "g": [
  "images/gallery-1.jpg",
  "images/gallery-2.jpg",
  "images/gallery-3.jpg",
  "images/gallery-4.jpg",
  "images/gallery-5.jpg",
  "images/gallery-6.jpg"
 ],
 "s": [
  "images/service-classic.jpg",
  "images/service-anti.jpg",
  "images/service-sport.jpg",
  "images/service-back.jpg"
 ]
};
const MAX="https://max.ru/u/f9LHodD0cOJM43ZCIczgCSKBZ7tLEcrUtYcnk6wrBUbVM066lwXk4ilfJhs";
const P=["M60 44C52 52 52 64 60 72C68 64 68 52 60 44Z","M60 72C48 72 40 64 38 54C48 54 56 60 60 72Z","M60 72C72 72 80 64 82 54C72 54 64 60 60 72Z","M60 72C46 76 34 72 28 64C38 60 50 64 60 72Z","M60 72C74 76 86 72 92 64C82 60 70 64 60 72Z"];
const S=[
{id:"classic",n:"Классический массаж всего тела",m:60,p:2000,img:IMG.s[0],d:"Расслабляет мышцы, снимает усталость и напряжение."},
{id:"anti",n:"Антицеллюлитный массаж",m:60,p:2500,img:IMG.s[1],d:"Живот, бёдра и ягодицы: интенсивная проработка проблемных зон."},
{id:"sport",n:"Спортивный массаж",m:90,p:3000,img:IMG.s[2],d:"Восстановление после нагрузок и тренировок."},
{id:"back",n:"Массаж спина, шея, ягодицы",m:30,p:1500,img:IMG.s[3],d:"Короткий сеанс при зажимах после сидячего дня."}];
const ALT=["Массаж спины","Кабинет и массажный стол","Массаж спины в тёплом свете","Работа с шеей и плечами","Мастер за работой","Отражение кабинета в зеркале"];
const OPEN=540,CLOSE=1200,BUF=20,STEP=30,KEY="mc_bookings",WD=["вс","пн","вт","ср","чт","пт","сб"];
const pad=n=>String(n).padStart(2,"0"),fmt=m=>pad(Math.floor(m/60))+":"+pad(m%60);
const dur=m=>m<60?m+" мин":m===60?"1 час":"1,5 часа";
const iso=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const saved=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){return[]}};
const save=b=>{try{localStorage.setItem(KEY,JSON.stringify(saved().concat([b])))}catch(e){}};
const demo=ds=>{let h=0;for(const c of ds)h=(h*31+c.charCodeAt(0))%9973;const st=[600,780,960,1080];return[0,3].map(k=>({date:ds,s:st[(h+k)%4],e:st[(h+k)%4]+60}))};
const free=(ds,du)=>{const now=new Date(),nm=now.getHours()*60+now.getMinutes(),bs=demo(ds).concat(saved().filter(b=>b.date===ds)),out=[];
for(let s=OPEN;s+du<=CLOSE;s+=STEP){const e=s+du;let ok=!(ds===iso(now)&&s<nm+30);bs.forEach(b=>{if(s<b.e+BUF&&e+BUF>b.s)ok=false});out.push({s,ok})}return out};

const Logo=({id,big})=>html`<svg className=${"logo"+(big?" big":"")} viewBox="0 0 120 120" role="img" aria-label="Логотип: мастер Екатерина"><defs><path id=${id} d="M60 60m-47 0a47 47 0 1 1 94 0a47 47 0 1 1-94 0"/></defs><text fontSize="9" fill="currentColor" fontFamily="Manrope,sans-serif"><textPath href=${"#"+id} textLength="292" lengthAdjust="spacing">МАСТЕР ЕКАТЕРИНА • МАСТЕР ЕКАТЕРИНА •</textPath></text><g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">${P.map(d=>html`<path key=${d} d=${d}/>`)}</g></svg>`;

function Rv({t="div",c="",d=0,children,...p}){const r=useRef(),[s,setS]=useState(0);
useEffect(()=>{const el=r.current;if(!el||!("IntersectionObserver"in window)){setS(2);return}
const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){setS(1);setTimeout(()=>setS(2),1400);io.disconnect()}},{threshold:.12,rootMargin:"0px 0px -6% 0px"});io.observe(el);return()=>io.disconnect()},[]);
return React.createElement(t,{ref:r,className:c+(s<2?" rv":"")+(s?" in":""),style:s<2?{transitionDelay:d*90+"ms"}:undefined,...p},children)}

function Header(){const[p,setP]=useState(0),[sc,setSc]=useState(false);
useEffect(()=>{const f=()=>{const m=document.documentElement.scrollHeight-innerHeight;setP(m>0?scrollY/m*100:0);setSc(scrollY>10)};f();addEventListener("scroll",f,{passive:true});return()=>removeEventListener("scroll",f)},[]);
return html`<header className=${sc?"sc":""}><${Logo} id="lc"/><b>Массаж & Chill</b><a className="btn" href="#book">Записаться</a><div id="pg" style=${{width:p+"%"}}/></header>`}

function Booking({sid,setSid}){
const svc=S.find(x=>x.id===sid),[days]=useState(()=>Array.from({length:14},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i);return d})),
[ds,setDs]=useState(null),[t,setT]=useState(null),[f,setF]=useState({name:"",phone:"",note:""}),[err,setErr]=useState(""),[done,setDone]=useState(null),[cp,setCp]=useState(false),ref=useRef();
useEffect(()=>{setT(null)},[sid,ds]);
useEffect(()=>{if(done&&ref.current)ref.current.scrollIntoView({behavior:"smooth",block:"center"})},[done]);
const slots=svc&&ds?free(ds,svc.m):null,any=slots&&slots.some(x=>x.ok),set=k=>e=>setF({...f,[k]:e.target.value});
const submit=e=>{e.preventDefault();
if(!svc)return setErr("Выберите услугу.");if(!ds)return setErr("Выберите день.");if(t===null)return setErr("Выберите время.");
const n=f.name.trim(),ph=f.phone.trim(),nt=f.note.trim();if(!n||!ph)return setErr("Укажите имя и телефон или ник в Telegram.");
setErr("");save({date:ds,s:t,e:t+svc.m});const dp=ds.split("-").reverse().join(".");
setDone({dp,tm:fmt(t),msg:"Здравствуйте! Хочу записаться на массаж.\nУслуга: "+svc.n+" ("+dur(svc.m)+", "+svc.p+" ₽)\nДата и время: "+dp+", "+fmt(t)+"–"+fmt(t+svc.m)+"\nИмя: "+n+"\nКонтакт: "+ph+(nt?"\nПожелания: "+nt:"")});setCp(false);setT(null)};
const copy=()=>{try{navigator.clipboard.writeText(done.msg)}catch(x){}setCp(true)};
return html`<div className="book" id="book"><div>
<${Rv} t="h2">Онлайн-запись<//>
<${Rv} t="p" c="lead">Выберите услугу, день и время. Заявку можно отправить в Telegram, Max, ВКонтакте или на почту, и я подтверждаю запись.<//>
<div className="step">1. Услуга</div>
<div className="opts">${S.map(x=>html`<button key=${x.id} type="button" className="opt" aria-pressed=${sid===x.id} onClick=${()=>setSid(x.id)}>${x.n}<small>${dur(x.m)} · ${x.p.toLocaleString("ru-RU")} ₽</small></button>`)}</div>
<div className="step">2. День</div>
<div className="opts days">${days.map(d=>html`<button key=${iso(d)} type="button" className="opt" aria-pressed=${ds===iso(d)} onClick=${()=>setDs(iso(d))}>${WD[d.getDay()]}<small>${d.getDate()}.${pad(d.getMonth()+1)}</small></button>`)}</div>
<div className="step">3. Время</div>
<div className="opts">${!slots?html`<span className="lead">Сначала выберите услугу и день.</span>`:!any?html`<span className="lead">На этот день свободного времени нет. Выберите другой день.</span>`:slots.map(x=>html`<button key=${x.s} type="button" className="opt" disabled=${!x.ok} aria-pressed=${t===x.s} onClick=${()=>setT(x.s)}>${fmt(x.s)}</button>`)}</div>
<div className="step">4. Ваши данные</div>
<form onSubmit=${submit} noValidate>
<input placeholder="Ваше имя" autoComplete="name" value=${f.name} onChange=${set("name")}/>
<input placeholder="Телефон или @ник в Telegram" autoComplete="tel" value=${f.phone} onChange=${set("phone")}/>
<textarea rows="2" placeholder="Пожелания или противопоказания (необязательно)" value=${f.note} onChange=${set("note")}/>
<p className="err" role="alert">${err}</p>
<button className="btn" type="submit">Записаться</button>
</form>
${done&&html`<div className="done" ref=${ref}><h3>Заявка готова</h3><p>Время закреплено за вами на сайте. Выберите, где вам удобнее написать мастеру:</p><pre>${done.msg}</pre>
<div className="row"><a className="btn" target="_blank" rel="noopener" href=${"https://t.me/KitKat_32?text="+encodeURIComponent(done.msg)}>Telegram</a><a className="btn" target="_blank" rel="noopener" href=${MAX} onClick=${copy}>Max</a><a className="btn" target="_blank" rel="noopener" href="https://vk.ru/kitkat_32" onClick=${copy}>ВКонтакте</a><a className="btn ghost" style=${{color:"#24150e",borderColor:"#24150e"}} href=${"mailto:massage.chill@mail.ru?subject="+encodeURIComponent("Запись на массаж, "+done.dp+" "+done.tm)+"&body="+encodeURIComponent(done.msg)}>Почта</a></div>
<p style=${{fontSize:14,margin:"10px 0 0",color:"var(--muted)"}}>${cp?"Текст заявки скопирован. Вставьте его в открывшийся чат и отправьте.":"В Telegram и на почте текст подставится сам. В Max и ВКонтакте он копируется при нажатии: вставьте его в чат."}</p></div>`}
</div></div>`}

function App(){const[sid,setSid]=useState(null),lk=(h,l,g)=>html`<a className=${"btn"+(g===0?"":" ghost")} href=${h} target="_blank" rel="noopener">${l}</a>`;
return html`<${React.Fragment}>
<${Header}/>
<div className="hero"><div className="hero-in"><div><h1>Руки лечат тело</h1><p>Классический, спортивный и антицеллюлитный массаж в студии Cherry Pick. Выберите время онлайн за минуту.</p><a className="btn" href="#book">Выбрать время</a></div><div className="arch"><img src=${IMG.hero} alt="Мастер массажа в студии Cherry Pick"/></div></div></div>
<section className="about" id="about"><${Rv} t="img" src=${IMG.about} alt="Мастер у вывески студии Cherry Pick"/><div>
<${Rv} t="h2">Обо мне<//>
<${Rv} t="p" c="lead" style=${{marginBottom:0}}>Меня зовут Екатерина. Я мастер массажа в Севастополе и работаю в студии эстетики лица и тела Cherry Pick. Перед сеансом спрашиваю, что беспокоит, и подбираю глубину и темп под ваше состояние.<//>
<ul className="facts">${["Опыт работы меньше года, но к каждому клиенту подхожу внимательно","Между клиентами всегда 20 минут: кабинет готов, я не спешу","Принимаю каждый день с 9:00 до 20:00","Сертификаты скоро появятся на сайте"].map((x,i)=>html`<${Rv} t="li" key=${x} d=${i}>${x}<//>`)}</ul></div></section>
<section id="services"><${Rv} t="h2">Услуги и цены<//><${Rv} t="p" c="lead">Выберите массаж и нажмите «Записаться»: время подберётся автоматически.<//>
<div className="grid">${S.map((x,i)=>html`<${Rv} t="article" c="card" key=${x.id} d=${i}><img src=${x.img} alt=${x.n} loading="lazy"/><div><h3>${x.n}</h3><p>${x.d}</p><span className="price" style=${{display:"block"}}>${x.p.toLocaleString("ru-RU")} ₽ · ${dur(x.m)}</span><p><a href="#book" onClick=${()=>setSid(x.id)}>Записаться</a></p></div><//>`)}</div></section>
<section id="gallery"><${Rv} t="h2">Как проходит сеанс<//><${Rv} t="p" c="lead">Тёплый свет, тишина и внимание к деталям.<//>
<div className="gal">${IMG.g.map((x,i)=>html`<${Rv} t="img" key=${i} src=${x} alt=${ALT[i]} loading="lazy" d=${i%3}/>`)}</div></section>
<${Booking} sid=${sid} setSid=${setSid}/>
<section id="contacts"><${Rv} t="h2">Контакты<//><${Rv} t="p" c="lead">Севастополь, ул. Воронина, 10. Принимаю каждый день с 9:00 до 20:00. Екатерина, мастер массажа.<//>
<h3 style=${{fontSize:26,marginBottom:10}}>Написать мастеру</h3>
<div className="links">${lk("tel:+79786812117","+7 (978) 681-21-17",0)}${lk("https://t.me/KitKat_32","Telegram")}${lk(MAX,"Max")}${lk("https://vk.ru/kitkat_32","ВКонтакте")}<a className="btn ghost" href="mailto:massage.chill@mail.ru">Почта</a></div>
<h3 style=${{fontSize:26,margin:"26px 0 10px"}}>Мы в соцсетях</h3>
<div className="links">${lk("https://t.me/massageEKiss","Telegram")}${lk("https://vk.ru/massageekiss","ВКонтакте")}${lk("https://www.instagram.com/makiss_34","Instagram")}${lk("https://www.tiktok.com/@massage.chill","TikTok")}</div></section>
<footer><${Logo} id="lc2" big=${true}/>© Массаж & Chill · Екатерина · Севастополь, ул. Воронина, 10 · Студия Cherry Pick</footer>
<//>`}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App}/>`);
