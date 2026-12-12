(function(){
var CATS=[["Electrónica","📱"],["Documentos y tarjetas","🪪"],["Llaves","🔑"],["Ropa y accesorios","🧥"],["Mochilas y bolsos","🎒"],["Libros y apuntes","📚"],["Otros","📦"]];
var LOCS=["Biblioteca central","Cafetería","Edificio de Ingeniería","Facultad de Ciencias","Auditorio","Gimnasio","Laboratorio de cómputo","Plaza central","Estacionamiento","Otro lugar"];
var KEY="op_campus_v1";
function ago(n){var d=new Date();d.setDate(d.getDate()-n);return iso(d)}
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
var items=[
{id:1,type:"found",title:"Mochila azul con parche",cat:"Mochilas y bolsos",loc:"Biblioteca central",date:ago(1),desc:"Mochila azul marino con un parche de cohete. Contiene cuadernos y un estuche. Está guardada en el mostrador.",name:"Laura Méndez",mail:"laura.mendez@uni.edu",done:false},
{id:2,type:"lost",title:"Audífonos inalámbricos blancos",cat:"Electrónica",loc:"Cafetería",date:ago(2),desc:"Estuche blanco con una calcomanía de gato. Los perdí durante el almuerzo del martes.",name:"Diego Ramírez",mail:"diego.ramirez@uni.edu",done:false},
{id:3,type:"found",title:"Credencial de estudiante",cat:"Documentos y tarjetas",loc:"Edificio de Ingeniería",date:ago(3),desc:"Credencial de la Facultad de Ingeniería. La entregué en la oficina de servicios escolares del primer piso.",name:"Marcos Ibarra",mail:"marcos.ibarra@uni.edu",done:false},
{id:4,type:"lost",title:"Llaves con llavero rojo",cat:"Llaves",loc:"Estacionamiento",date:ago(4),desc:"Tres llaves y un llavero rojo de goma con la letra “A”. Posiblemente cayeron cerca de la puerta norte.",name:"Ana Torres",mail:"ana.torres@uni.edu",done:false},
{id:5,type:"found",title:"Calculadora científica Casio",cat:"Electrónica",loc:"Laboratorio de cómputo",date:ago(5),desc:"Calculadora Casio fx-991 con iniciales grabadas en la parte trasera. Estaba sobre una mesa del fondo.",name:"Sofía Castillo",mail:"sofia.castillo@uni.edu",done:false},
{id:6,type:"lost",title:"Sudadera gris de la universidad",cat:"Ropa y accesorios",loc:"Gimnasio",date:ago(6),desc:"Sudadera gris talla M con el escudo bordado. La dejé en las bancas después de la clase de yoga.",name:"Pablo Navarro",mail:"pablo.navarro@uni.edu",done:false},
{id:7,type:"found",title:"Libro de Cálculo con apuntes",cat:"Libros y apuntes",loc:"Facultad de Ciencias",date:ago(8),desc:"Libro de Cálculo diferencial con muchas notas a lápiz y separadores amarillos. Lo tiene el conserje del edificio.",name:"Valeria Soto",mail:"valeria.soto@uni.edu",done:false},
{id:8,type:"lost",title:"Botella térmica verde",cat:"Otros",loc:"Auditorio",date:ago(10),desc:"Botella térmica verde militar con una abolladura en la base. Se me quedó después de la conferencia.",name:"Camila Reyes",mail:"camila.reyes@uni.edu",done:true}
];
try{var s=localStorage.getItem(KEY);if(s){var p=JSON.parse(s);if(Array.isArray(p)&&p.length)items=p}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(items))}catch(e){}}

var $=function(id){return document.getElementById(id)};
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function emoji(c){for(var i=0;i<CATS.length;i++)if(CATS[i][0]===c)return CATS[i][1];return"📦"}
function when(d){var a=new Date(d+"T00:00:00"),t=new Date();t.setHours(0,0,0,0);var n=Math.round((t-a)/864e5);if(n<=0)return"Hoy";if(n===1)return"Ayer";if(n<31)return"Hace "+n+" días";return a.toLocaleDateString("es",{day:"numeric",month:"short"})}
function fill(sel,list,ph){sel.innerHTML='<option value="">'+ph+'</option>'+list.map(function(x){return'<option>'+esc(x)+'</option>'}).join("")}
fill($("floc"),LOCS,"📍 Todos los lugares");
fill($("cat"),CATS.map(function(c){return c[0]}),"Selecciona…");
fill($("loc"),LOCS,"Selecciona…");

/* ---------- Vocabulario: sinónimos formales e informales ---------- */
var SYN=[
 {cat:"Electrónica",w:["celular","cel","movil","telefono","fono","smartphone","iphone","android","samsung","xiaomi","motorola","cell","phone"]},
 {cat:"Electrónica",w:["audifonos","auriculares","cascos","airpods","earbuds","headphones","handsfree","manos libres","chicharos","audis","cascitos","pods"]},
 {cat:"Electrónica",w:["laptop","portatil","computadora","compu","notebook","ordenador","macbook","lap"]},
 {cat:"Electrónica",w:["cargador","cable","power bank","powerbank","bateria externa","adaptador","enchufe"]},
 {cat:"Electrónica",w:["calculadora","calcu","casio","graficadora"]},
 {cat:"Electrónica",w:["usb","memoria","pendrive","pen drive","flash","memoria usb"]},
 {cat:"Electrónica",w:["tablet","tableta","ipad"]},
 {cat:"Electrónica",w:["reloj","smartwatch","watch","pulsera inteligente"]},
 {cat:"Documentos y tarjetas",w:["credencial","carnet","carne","identificacion","ine","cedula","dni","gafete","tarjeta","pase","matricula"]},
 {cat:"Documentos y tarjetas",w:["cartera","billetera","monedero","wallet","tarjetero","bille"]},
 {cat:"Llaves",w:["llaves","llave","llavero","keys","manojo","copia"]},
 {cat:"Ropa y accesorios",w:["sudadera","buzo","hoodie","sueter","sweater","jersey","chompa","polera","canguro","sudadero"]},
 {cat:"Ropa y accesorios",w:["chamarra","chaqueta","campera","abrigo","chumpa","casaca","cazadora","chamarrita","rompevientos"]},
 {cat:"Ropa y accesorios",w:["gorra","cachucha","gorro","jockey","visera","beanie"]},
 {cat:"Ropa y accesorios",w:["lentes","gafas","anteojos","espejuelos","antiparras","lentes de sol"]},
 {cat:"Ropa y accesorios",w:["bufanda","panuelo","paliacate"]},
 {cat:"Ropa y accesorios",w:["tenis","zapatillas","zapatos","deportivos","bambas","championes"]},
 {cat:"Ropa y accesorios",w:["anillo","arete","aretes","pendiente","collar","cadena","pulsera","esclava"]},
 {cat:"Mochilas y bolsos",w:["mochila","morral","backpack","maleta","bulto","macuto","mochi"]},
 {cat:"Mochilas y bolsos",w:["bolso","bolsa","cangurera","rinonera","tote","bandolera","bolsita"]},
 {cat:"Mochilas y bolsos",w:["estuche","lapicera","cartuchera","plumero","neceser","cosmetiquera"]},
 {cat:"Libros y apuntes",w:["libro","manual","libraco"]},
 {cat:"Libros y apuntes",w:["cuaderno","libreta","apuntes","notas","carpeta","agenda","bloc"]},
 {cat:"Otros",w:["botella","termo","cilindro","pachon","tomatodo","vaso","cantimplora"]},
 {cat:"Otros",w:["tupper","toper","tupperware","lonchera","fiambrera","taper"]},
 {cat:"Otros",w:["paraguas","sombrilla"]},
 {cat:"Otros",w:["bici","bicicleta","candado","patineta","patin","scooter"]}
];
var STOP=["de","del","la","el","los","las","un","una","unos","unas","mi","mis","su","sus","con","sin","y","o","en","para","por","que","se","me","lo","al","es"];
function norm(s){return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"")}
function words(s){return norm(s).replace(/[^a-z0-9]+/g," ").trim().split(" ").filter(Boolean)}
function stem(w){return w.length>3&&w.charAt(w.length-1)==="s"?w.slice(0,-1):w}
function groupsFor(tok){
  var t=stem(tok),out=[];
  SYN.forEach(function(g,gi){
    if(g.w.some(function(w){var s=stem(norm(w));if(s.indexOf(" ")>=0)return t.length>=4&&s.split(" ").some(function(x){return stem(x)===t});return s===t||(t.length>=4&&s.indexOf(t)===0)}))out.push(gi)});
  return out}
function expand(q){
  var toks=words(q).filter(function(w){return STOP.indexOf(w)<0&&(w.length>1||/\d/.test(w))}),sets=[],extra=[];
  toks.forEach(function(tok){
    var set=[stem(tok)];
    groupsFor(tok).forEach(function(gi){SYN[gi].w.forEach(function(w){var s=stem(norm(w));if(set.indexOf(s)<0){set.push(s);if(extra.indexOf(w)<0)extra.push(w)}})});
    sets.push(set)});
  return{sets:sets,extra:extra}}
function suggestCat(text){var t=words(text);for(var i=0;i<t.length;i++){var g=groupsFor(t[i]);if(g.length)return SYN[g[0]].cat}return""}
function hayOf(i){return" "+words(i.title+" "+i.desc+" "+i.cat+" "+i.loc).join(" ")+" "}

/* ---------- Detección de información no válida ---------- */
var LETTERS=/[a-záéíóúüñ]/gi;
function nLetters(s){return(s.match(LETTERS)||[]).length}
function nWords(s){return s.split(/\s+/).filter(function(w){return/[a-záéíóúüñ]{2,}/i.test(w)}).length}
function junk(s){
  var n=norm(s),w=words(s);
  if(/(.)\1{3,}/.test(n.replace(/\s/g,"")))return true;              // aaaa, 1111, !!!!
  if(/[bcdfghjklmnpqrstvwxz]{5,}/.test(n))return true;               // sdfghj
  if(/qwert|asdfg|zxcv|hjkl|poiu|lkjh|mnbv/.test(n))return true;     // teclado
  if(w.some(function(x){return x.length>=4&&/^[a-z]+$/.test(x)&&!/[aeiouy]/.test(x)}))return true;
  if(w.length>=3&&w.every(function(x){return x===w[0]}))return true; // hola hola hola
  return false}

/* ---------- Listado ---------- */
var tab="all",activeCat="";
$("cats").innerHTML=[["","Todas","✨"]].concat(CATS.map(function(c){return[c[0],c[0],c[1]]})).map(function(c){
  return'<button type="button" class="chip" data-cat="'+esc(c[0])+'" aria-pressed="'+(c[0]===""?"true":"false")+'"><span aria-hidden="true">'+c[2]+'</span> '+esc(c[1])+'</button>'}).join("");
function syncChips(){document.querySelectorAll("#cats .chip").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.cat===activeCat?"true":"false")})}
function syncTabs(){document.querySelectorAll(".tab").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.tab===tab?"true":"false")})}

function render(){
  var raw=$("q").value.trim(),ex=expand(raw),fl=$("floc").value,sd=$("showDone").checked;
  $("clearQ").hidden=!raw;
  var h="";
  if(raw&&!nLetters(raw))h='<span class="warn">⚠️ Escribe con palabras qué objeto buscas (por ejemplo: <i>celular</i>, <i>llaves</i>, <i>mochila</i>). Solo números o símbolos casi nunca encuentran nada.</span>';
  else if(raw&&junk(raw))h='<span class="warn">⚠️ Eso no parece el nombre de un objeto. Prueba con algo como <i>audífonos blancos</i>.</span>';
  else if(ex.extra.length)h='🔁 También buscamos: <b>'+ex.extra.slice(0,8).map(esc).join(", ")+'</b>'+(ex.extra.length>8?"…":"");
  $("qhint").innerHTML=h;

  var base=items.filter(function(i){
    if(!sd&&i.done)return false;
    if(activeCat&&i.cat!==activeCat)return false;
    if(fl&&i.loc!==fl)return false;
    if(ex.sets.length){var hay=hayOf(i);if(!ex.sets.every(function(set){return set.some(function(t){return hay.indexOf(" "+t)>=0})}))return false}
    return true});
  $("c-all").textContent=base.length;
  $("c-found").textContent=base.filter(function(i){return i.type==="found"}).length;
  $("c-lost").textContent=base.filter(function(i){return i.type==="lost"}).length;
  var list=base.filter(function(i){return tab==="all"||i.type===tab}).sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:b.id-a.id});
  var any=!!(raw||activeCat||fl||tab!=="all");
  $("clearAll").hidden=!any;
  $("rescount").textContent=list.length===1?"1 reporte":list.length+" reportes";
  if(!list.length){
    $("grid").innerHTML='<div class="empty"><div style="font-size:2.4rem">🤷</div><p><b>No encontramos reportes con esos filtros.</b><br>'+(any?"Prueba con otra palabra o quita algún filtro.":"")+'<br>Si perdiste algo, publícalo para que otros lo vean.</p><div class="actions center">'+(any?'<button class="btn ghost" type="button" data-clear>Limpiar filtros</button>':'')+'<button class="btn" type="button" data-open="lost">Reportar objeto perdido</button></div></div>';return}
  $("grid").innerHTML=list.map(function(i){
    return'<button class="card'+(i.done?" done":"")+' '+i.type+'" type="button" data-id="'+i.id+'"><div class="row"><span class="emoji" aria-hidden="true">'+emoji(i.cat)+'</span><span class="badge '+(i.done?"done":i.type)+'">'+(i.done?"✔ Resuelto":i.type==="found"?"Encontrado":"Perdido")+'</span></div><h3>'+esc(i.title)+'</h3><div class="meta">📍 '+esc(i.loc)+' · 🕒 '+when(i.date)+'</div><p class="desc">'+esc(i.desc)+'</p><span class="more">'+(i.done?"Ver detalle":i.type==="found"?"¿Es tuyo? Ver detalle":"¿Lo viste? Ver detalle")+' →</span></button>'}).join("")}

function clearFilters(){$("q").value="";$("floc").value="";activeCat="";tab="all";syncChips();syncTabs();render()}

document.querySelectorAll(".tab").forEach(function(b){b.addEventListener("click",function(){tab=b.dataset.tab;syncTabs();render()})});
["q","floc","showDone"].forEach(function(id){$(id).addEventListener("input",render)});
$("clearQ").addEventListener("click",function(){$("q").value="";render();$("q").focus()});

/* ---------- Overlays ---------- */
var toastT;
function toast(m){var t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove("show")},3200)}
var lastFocus;
function openOv(id){lastFocus=document.activeElement;$(id).classList.add("open");document.body.classList.add("lock")}
function closeAll(){document.querySelectorAll(".overlay").forEach(function(o){o.classList.remove("open")});document.body.classList.remove("lock");if(lastFocus&&lastFocus.focus)lastFocus.focus()}
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeAll()});
document.querySelectorAll(".overlay").forEach(function(o){o.addEventListener("click",function(e){if(e.target===o)closeAll()})});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t.closest("[data-close]")){closeAll();return}
  var o=t.closest("[data-open]");if(o){openForm(o.dataset.open);return}
  if(t.closest("[data-clear]")){clearFilters();return}
  var ch=t.closest("#cats .chip");if(ch){activeCat=ch.dataset.cat;syncChips();render();return}
  var d=t.closest("[data-days]");if(d){$("date").value=ago(+d.dataset.days);markDate();if(touched.date)validate(false);return}
  var c=t.closest(".card");if(c)openDetail(+c.dataset.id)});

function openDetail(id){
  var i=items.filter(function(x){return x.id===id})[0];if(!i)return;
  var found=i.type==="found";
  var subj=encodeURIComponent("Objetos Perdidos: "+i.title);
  var body=encodeURIComponent("Hola "+i.name+", te escribo por tu reporte “"+i.title+"” en Objetos Perdidos del campus.");
  $("detail").innerHTML='<button class="x" type="button" data-close aria-label="Cerrar">×</button><div style="font-size:2.4rem" aria-hidden="true">'+emoji(i.cat)+'</div><h2 id="dt">'+esc(i.title)+'</h2><span class="badge '+(i.done?"done":i.type)+'">'+(i.done?"✔ Resuelto":found?"Encontrado":"Perdido")+'</span><p>'+esc(i.desc)+'</p><dl><dt>📍 Lugar</dt><dd>'+esc(i.loc)+'</dd><dt>🕒 Fecha</dt><dd>'+when(i.date)+'</dd><dt>🏷️ Categoría</dt><dd>'+esc(i.cat)+'</dd><dt>👤 Publicó</dt><dd>'+esc(i.name)+'</dd><dt>✉️ Contacto</dt><dd>'+esc(i.mail)+' <button class="link" type="button" id="copyMail">Copiar</button></dd></dl><div class="tip">💡 '+(found?"Si es tuyo, menciona una seña que no aparezca en el reporte para confirmar que te pertenece.":"Si lo encontraste, escribe a esta persona y acuerden verse en un lugar público del campus.")+'</div><div class="actions"><a class="btn" href="mailto:'+esc(i.mail)+'?subject='+subj+'&body='+body+'">'+(found?"✉️ Es mío, contactar":"✉️ Lo encontré, contactar")+'</a><button class="btn ghost" type="button" id="toggleDone">'+(i.done?"Reabrir reporte":"✔ Marcar como resuelto")+'</button></div>';
  $("toggleDone").addEventListener("click",function(){i.done=!i.done;save();render();closeAll();toast(i.done?"Reporte marcado como resuelto":"Reporte reabierto")});
  $("copyMail").addEventListener("click",function(){
    try{navigator.clipboard.writeText(i.mail).then(function(){toast("Correo copiado")},function(){toast(i.mail)})}catch(e){toast(i.mail)}});
  openOv("ovDetail")}

/* ---------- Formulario ---------- */
var F=["title","cat","loc","date","desc","name","mail"];
var touched={},catPicked=false;
function setErr(k,m){$("e-"+k).textContent=m?"⚠️ "+m:"";$(k).classList.toggle("invalid",!!m);$(k).setAttribute("aria-invalid",m?"true":"false");$(k).setAttribute("aria-describedby","e-"+k)}
function today(){return iso(new Date())}
function curType(){return document.querySelector('input[name="type"]:checked').value}

function check(v){
  var e={};
  // Objeto
  if(v.title.length<3)e.title="Escribe al menos 3 caracteres.";
  else if(nLetters(v.title)<3)e.title="Escribe el nombre del objeto con palabras, no solo números o símbolos. Ej.: “Celular Samsung negro”.";
  else if(junk(v.title))e.title="Eso no parece el nombre de un objeto. Escribe algo como “Llaves con llavero rojo”.";
  if(!v.cat)e.cat="Elige una categoría.";
  if(!v.loc)e.loc="Elige un lugar.";
  // Fecha
  if(!v.date)e.date="Indica la fecha aproximada.";
  else if(v.date>today())e.date="La fecha no puede ser futura.";
  else if(v.date<ago(180))e.date="Solo se aceptan reportes de los últimos 6 meses.";
  // Descripción
  if(v.desc.length<10)e.desc="Describe el objeto con al menos 10 caracteres.";
  else if(nLetters(v.desc)<8||nWords(v.desc)<2)e.desc="Describe el objeto con palabras: color, marca, tamaño o alguna seña. Solo números o símbolos no ayudan.";
  else if(junk(v.desc))e.desc="La descripción parece texto al azar. Cuéntanos cómo es el objeto.";
  // Nombre
  if(v.name.length<2)e.name="Escribe tu nombre.";
  else if(/\d/.test(v.name))e.name="Tu nombre no puede llevar números.";
  else if(!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' .-]+$/.test(v.name))e.name="Usa solo letras en tu nombre.";
  else if(nLetters(v.name)<2||junk(v.name))e.name="Escribe tu nombre real para que puedan contactarte.";
  // Correo
  if(!v.mail)e.mail="Escribe tu correo para que puedan contactarte.";
  else if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.mail)||!/@[^@]*[a-z][^@]*\./i.test(v.mail))e.mail="Ingresa un correo válido, como nombre@universidad.edu.";
  return e}

function validate(all){
  var v={},bad=[];F.forEach(function(k){v[k]=$(k).value.trim()});
  var e=check(v);
  F.forEach(function(k){if(all)touched[k]=true;setErr(k,touched[k]?e[k]:"");if(e[k])bad.push(k)});
  return{v:v,bad:bad}}

function updateCounts(){$("n-title").textContent=$("title").value.length+"/60";$("n-desc").textContent=$("desc").value.length+"/300"}
function markDate(){var v=$("date").value;document.querySelectorAll("[data-days]").forEach(function(b){b.setAttribute("aria-pressed",ago(+b.dataset.days)===v?"true":"false")})}
function updateType(){
  var found=curType()==="found";
  $("ft").textContent=found?"Reportar un objeto encontrado":"Reportar un objeto perdido";
  $("l-title").textContent=found?"¿Qué encontraste?":"¿Qué perdiste?";
  $("l-loc").textContent=found?"¿Dónde lo encontraste?":"¿Dónde lo perdiste?";
  $("desc").placeholder=found?"Color, marca, dónde lo dejaste guardado…":"Color, marca, tamaño, stickers, señas particulares…";
  $("h-desc").textContent=found?"🔒 No reveles todos los detalles: deja que el dueño confirme alguna seña.":"💡 Entre más detalles des, más fácil será reconocerlo.";
  $("submitBtn").textContent=found?"Publicar objeto encontrado":"Publicar objeto perdido"}
document.querySelectorAll('input[name="type"]').forEach(function(r){r.addEventListener("change",updateType)});

F.forEach(function(k){
  $(k).addEventListener("input",function(){if(touched[k])validate(false)});
  $(k).addEventListener("blur",function(){if($(k).value.trim()){touched[k]=true;validate(false)}});
});
$("title").addEventListener("input",function(){
  updateCounts();
  if(catPicked)return;
  var c=suggestCat($("title").value);
  if(c){$("cat").value=c;$("cathint").textContent="✨ Sugerida por el nombre del objeto";if(touched.cat)validate(false)}
  else if($("cathint").textContent){$("cat").value="";$("cathint").textContent=""}});
$("cat").addEventListener("change",function(){catPicked=true;$("cathint").textContent=""});
$("desc").addEventListener("input",updateCounts);
$("date").addEventListener("input",markDate);

function openForm(type){
  $("form").reset();touched={};catPicked=false;
  document.querySelector('input[name="type"][value="'+(type==="found"?"found":"lost")+'"]').checked=true;
  $("date").max=today();$("date").min=ago(180);$("date").value=today();
  F.forEach(function(k){setErr(k,"")});
  $("cathint").textContent="";
  updateType();updateCounts();markDate();
  openOv("ovForm");setTimeout(function(){$("title").focus()},50)}

$("form").addEventListener("submit",function(ev){
  ev.preventDefault();
  var r=validate(true);
  if(r.bad.length){$(r.bad[0]).focus();toast(r.bad.length===1?"Revisa el campo marcado en rojo":"Revisa los "+r.bad.length+" campos marcados en rojo");return}
  var type=curType();
  items.unshift({id:Date.now(),type:type,title:r.v.title,cat:r.v.cat,loc:r.v.loc,date:r.v.date,desc:r.v.desc,name:r.v.name,mail:r.v.mail,done:false});
  save();
  clearFilters();closeAll();window.scrollTo({top:0,behavior:"smooth"});
  toast("¡Listo! Tu reporte ya está publicado")});
render();
})();
