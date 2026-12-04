// Самодостаточный скрипт: работает и при открытии index.html напрямую (file://),
// и при публикации сайта на веб-сервере.
const STORAGE_KEY="briz-artbook-draft-ru-v5";
const palettes={
 mango:{name:"МАНГО-КЛУБ",number:"ПАЛИТРА 01",desc:"Солнечный жёлтый / сочный оранжевый / океанский контраст",colors:["#FF7626","#FFD34E","#FFF4DC","#173B3F"],ink:"#173B3F",paper:"#FFF4DC",accent:"#FF7626",soft:"#FFD34E"},
 sunset:{name:"ПОСЛЕ ЗАКАТА",number:"ПАЛИТРА 02",desc:"Коралловый закат / персиковый песок / вечерний индиго",colors:["#FF6548","#FFB45B","#FFF0DF","#292744"],ink:"#292744",paper:"#FFF0DF",accent:"#FF6548",soft:"#FFB45B"},
 citrus:{name:"ЦИТРУСОВАЯ ВОЛНА",number:"ПАЛИТРА 03",desc:"Лимонный / лаймовый / природный зелёный",colors:["#E7B92F","#B9D66B","#F8F6D9","#214B3D"],ink:"#214B3D",paper:"#F8F6D9",accent:"#E7B92F",soft:"#B9D66B"}
};
const demoState={name:"БРИЗ",slogan:"Поймай волну. Почувствуй свободу.",audience:"Сёрферы, путешественники и любители активного отдыха, которые выбирают свободу, качество и яркие впечатления.",goal:"Создавать стильные и надёжные доски для сёрфинга, вдохновляя людей чаще выходить к океану и находить свой ритм.",character:"Смелый, солнечный, свободный, энергичный.",paletteId:"mango",fontId:"manrope",fontSize:64,previewText:"Поймай волну. Почувствуй свободу.",layoutId:"classic"};
const cloneDemo=()=>({...demoState});
function loadState(){try{const raw=localStorage.getItem(STORAGE_KEY);if(!raw)return{state:cloneDemo(),warning:""};const data=JSON.parse(raw);if(!data||typeof data!=="object")throw Error("Invalid draft");return{state:{...cloneDemo(),...data},warning:""};}catch(e){return{state:cloneDemo(),warning:"Не удалось прочитать черновик. Продолжайте без сохранения."};}}
function saveState(state){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));return true;}catch(e){return false;}}
function resetState(){try{localStorage.removeItem(STORAGE_KEY);return true;}catch(e){return false;}}
const loaded=loadState();let state=loaded.state;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const toast=$("#toast");
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);}
function palette(){return palettes[state.paletteId]||palettes.mango;}
function applyPalette(){
 const p=palette();document.documentElement.style.setProperty("--ink",p.ink);document.documentElement.style.setProperty("--paper",p.paper);document.documentElement.style.setProperty("--accent",p.accent);document.documentElement.style.setProperty("--soft",p.soft);
 $("#palette-title").innerHTML=p.name.replace(" ","<br>");$("#palette-number").textContent=p.number;$("#palette-desc").textContent=p.desc;
 $("#palette-display").style.background=p.paper;$("#palette-display").style.color=p.ink;
 $("#color-chips").innerHTML=p.colors.map((c,i)=>`<button class="color-chip" type="button" data-color="${c}" aria-label="Цвет ${c}" style="--chip:${c};--chip-text:${i===0?"#fff":p.ink}"><span>${c}</span></button>`).join("");
 $$(".palette-choice").forEach(b=>{const on=b.dataset.palette===state.paletteId;b.classList.toggle("active",on);b.setAttribute("aria-pressed",String(on));});

 const pack=$("#pack-name");pack.textContent=state.name||"БРИЗ";
 ["#poster","#social-card"].forEach(s=>{$(s).style.setProperty("--ink",p.ink);$(s).style.setProperty("--paper",p.paper);$(s).style.setProperty("--accent",p.accent);$(s).style.setProperty("--soft",p.soft);});
 $("#final-swatches").innerHTML=p.colors.map(c=>`<i style="background:${c}" title="${c}"></i>`).join("");
 $("#final-palette-name").textContent=p.name;
 document.querySelectorAll(".mini-packaging").forEach(el=>{el.style.background=p.accent;el.style.color=p.ink;});
}
function applyFont(){
 const family=state.fontId==="space"?"'Montserrat',sans-serif":"'Manrope',sans-serif";
 document.documentElement.style.setProperty("--display",family);document.documentElement.style.setProperty("--headline-size",`${state.fontSize}px`);
 $("#font-select").value=state.fontId;$("#font-size").value=state.fontSize;$("#font-size-value").textContent=`${state.fontSize} ПИКС.`;
 $("#type-preview").textContent=state.previewText||" ";$("#final-font-name").textContent=state.fontId==="space"?"Монтсеррат":"Манроп";$("#final-type-sample").textContent=state.previewText||" ";
}
function applyText(){
 const n=state.name||"БРИЗ",s=state.slogan||"Твой слоган";
 $("#brief-preview-name").textContent=n;$("#brief-preview-slogan").textContent=s;$("#pack-name").textContent=n;
 $("#final-name").textContent=n;$("#final-slogan").textContent=s;
 $("#final-audience").textContent=state.audience||"Не указано";$("#final-goal").textContent=state.goal||"Не указано";$("#final-character").textContent=state.character||"Не указано";
 $$(".mock-name").forEach(e=>e.textContent=n);$$(".mock-slogan").forEach(e=>e.textContent=s);
 $("#mini-name-one").textContent=n;$("#mini-name-two").textContent=n;$("#mini-slogan-one").textContent=s;$("#mini-slogan-two").textContent=s;
}
function applyLayout(){
 ["#poster","#social-card"].forEach(s=>$(s).classList.toggle("dynamic",state.layoutId==="dynamic"));
 $$(".layout-choice").forEach(b=>{const on=b.dataset.layout===state.layoutId;b.classList.toggle("active",on);b.setAttribute("aria-pressed",String(on));});
}
function render(){
 $("#brand-name").value=state.name;$("#brand-slogan").value=state.slogan;$("#brand-audience").value=state.audience;$("#brand-goal").value=state.goal;$("#brand-character").value=state.character;$("#preview-text").value=state.previewText;
 applyPalette();applyFont();applyText();applyLayout();
}
function persist(){const ok=saveState(state);if(!ok)notify("Хранилище недоступно — продолжайте без сохранения.");}
function update(key,value){state={...state,[key]:value};render();persist();}
function bindText(id,key,callback){$(id).addEventListener("input",e=>{state[key]=e.target.value;callback();persist();});}
bindText("#brand-name","name",applyText);bindText("#brand-slogan","slogan",applyText);bindText("#brand-audience","audience",applyText);bindText("#brand-goal","goal",applyText);bindText("#brand-character","character",applyText);bindText("#preview-text","previewText",applyFont);
$$(".palette-choice").forEach(b=>b.addEventListener("click",()=>{update("paletteId",b.dataset.palette);notify(`Палитра «${palette().name}» применена`);}));
$("#color-chips").addEventListener("click",async e=>{const chip=e.target.closest(".color-chip");if(!chip)return;const value=chip.dataset.color;try{await navigator.clipboard.writeText(value);notify(`${value} скопирован`);}catch{const field=document.createElement("textarea");field.value=value;document.body.append(field);field.select();try{document.execCommand("copy");notify(`${value} скопирован`);}catch{notify(`Код цвета: ${value}`);}field.remove();}});
$("#font-select").addEventListener("change",e=>update("fontId",e.target.value));$("#font-size").addEventListener("input",e=>update("fontSize",Number(e.target.value)));
$$(".layout-choice").forEach(b=>b.addEventListener("click",()=>update("layoutId",b.dataset.layout)));
$("#reset-button").addEventListener("click",(event)=>{
  event.preventDefault();
  state=cloneDemo();
  let ok=true;
  try{
   Object.keys(localStorage).filter(key=>key.startsWith("briz-artbook-draft-")).forEach(key=>localStorage.removeItem(key));
   localStorage.removeItem(STORAGE_KEY);
  }catch(error){ok=false;}
  $("#board-model").value="универсальная";
  $("#board-color").value="#FFF4DC";
  $("#board-pattern").value="stripe";
  render();
  updateBoard();
  notify(ok?"Все настройки и эскиз возвращены к исходному виду":"Настройки на странице сброшены, но браузер запретил очистку сохранённых данных");
 });
 $("#print-button").addEventListener("click",()=>window.print());
const navLinks=$$(".chapter-nav a"),sections=$$(".page-section");
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;const id=entry.target.id;navLinks.forEach(a=>a.classList.toggle("active",a.dataset.nav===id));const order=["cover","manifesto","voice","logo-rules","colors","type","graphics","world","carriers","builder","downloads","final"];const idx=order.indexOf(id);$("#footer-progress").textContent=`${String(Math.max(1,idx)).padStart(2,"0")} / 11 — ${entry.target.dataset.title}`;});},{threshold:.45});
sections.forEach(s=>observer.observe(s));
function validateRoute(){
 const hash=decodeURIComponent(location.hash.slice(1));
 const error=$("#route-error");
 if(!hash){error.hidden=true;return;}
 const exists=document.getElementById(hash);
 error.hidden=!!exists;
 if(exists){exists.scrollIntoView({behavior:"smooth",block:"start"});}
}
window.addEventListener("hashchange",()=>{const hash=decodeURIComponent(location.hash.slice(1));const exists=!hash||document.getElementById(hash);$("#route-error").hidden=!!exists;if(!exists)window.scrollTo({top:0,behavior:"smooth"});});
window.addEventListener("load",()=>{const hash=decodeURIComponent(location.hash.slice(1));if(hash){const target=document.getElementById(hash);if(target)target.scrollIntoView();else $("#route-error").hidden=false;}});
if(loaded.warning)notify(loaded.warning);

// Дополнительные нормативные и прикладные интерактивы брендбука
$$('.carrier-filter').forEach(btn=>btn.addEventListener('click',()=>{
 const f=btn.dataset.filter; $$('.carrier-filter').forEach(x=>x.classList.toggle('active',x===btn));
 $$('.carrier-card').forEach(card=>card.hidden=!(f==='all'||card.dataset.kind===f));
}));
$('#logo-grid-toggle')?.addEventListener('click',e=>{const on=$('#logo-safe').classList.toggle('show-grid');e.currentTarget.setAttribute('aria-pressed',String(on));e.currentTarget.textContent=on?'СКРЫТЬ ОХРАННОЕ ПОЛЕ':'ПОКАЗАТЬ ОХРАННОЕ ПОЛЕ';});
$('#logo-bg-toggle')?.addEventListener('click',e=>{const el=$('#logo-safe');const on=el.classList.toggle('dark-bg');e.currentTarget.setAttribute('aria-pressed',String(on));});
function updateBoard(){
 const color=$('#board-color').value,pattern=$('#board-pattern').value,model=$('#board-model').value;
 const board=$('#builder-board');board.style.setProperty('--board-color',color);board.dataset.pattern=pattern;
 board.classList.toggle('short',model==='короткая');board.classList.toggle('long',model==='длинная');
 const names={stripe:'диагональная полоса',wave:'волновой рисунок',sun:'солнечный круг',plain:'без рисунка'};
 $('#board-description').textContent=`${model[0].toUpperCase()+model.slice(1)} модель · ${color} · ${names[pattern]}.`;
}
['#board-color','#board-pattern','#board-model'].forEach(id=>$(id)?.addEventListener('change',updateBoard));
$('#board-export')?.addEventListener('click',()=>{
 const color=$('#board-color').value,pattern=$('#board-pattern').value,model=$('#board-model').value;
 let art='';if(pattern==='stripe')art='<path d="M10 150 L190 90 L190 155 L10 215Z" fill="#FF7626"/>';if(pattern==='wave')art='<path d="M30 145 Q75 90 120 145 T210 145 M30 175 Q75 120 120 175 T210 175" fill="none" stroke="#FF7626" stroke-width="13" stroke-linecap="round"/>';if(pattern==='sun')art='<circle cx="110" cy="155" r="45" fill="#FFD34E"/>';
 const height=model==='длинная'?650:model==='короткая'?430:540;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="${height+40}" viewBox="0 0 240 ${height+40}"><rect width="240" height="${height+40}" fill="#f7f0df"/><path d="M120 12 C55 12 28 100 34 ${height/2} C40 ${height-20} 80 ${height+10} 120 ${height+10} C160 ${height+10} 200 ${height-20} 206 ${height/2} C212 100 185 12 120 12Z" fill="${color}" stroke="#173B3F" stroke-width="3"/><g transform="translate(15 ${height*.28})">${art}</g><text x="120" y="${height*.18}" font-family="Arial,sans-serif" font-size="22" font-weight="bold" text-anchor="middle" fill="#173B3F">БРИЗ</text><path d="M105 ${height-15} L120 ${height-42} L135 ${height-15}Z" fill="#173B3F"/></svg>`;
 const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));const a=document.createElement('a');a.href=url;a.download='briz-board-sketch.svg';a.click();URL.revokeObjectURL(url);notify('Эскиз доски подготовлен');
});
updateBoard();

render();
