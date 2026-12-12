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
fill($("fcat"),CATS.map(function(c){return c[0]}),"Todas las categorías");
fill($("floc"),LOCS,"Todos los lugares");
fill($("cat"),CATS.map(function(c){return c[0]}),"Selecciona…");
fill($("loc"),LOCS,"Selecciona…");

var tab="all";
function render(){
  var q=$("q").value.trim().toLowerCase(),fc=$("fcat").value,fl=$("floc").value,sd=$("showDone").checked;
  var base=items.filter(function(i){
    if(!sd&&i.done)return false;
    if(fc&&i.cat!==fc)return false;
    if(fl&&i.loc!==fl)return false;
    if(q&&(i.title+" "+i.desc+" "+i.cat+" "+i.loc).toLowerCase().indexOf(q)<0)return false;
    return true});
  $("c-all").textContent=base.length;
  $("c-found").textContent=base.filter(function(i){return i.type==="found"}).length;
  $("c-lost").textContent=base.filter(function(i){return i.type==="lost"}).length;
  var list=base.filter(function(i){return tab==="all"||i.type===tab}).sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:b.id-a.id});
  if(!list.length){$("grid").innerHTML='<div class="empty"><div style="font-size:2rem">🤷</div><p>No encontramos reportes con esos filtros.<br>Si perdiste algo, publícalo para que otros lo vean.</p><button class="btn" type="button" data-open>Reportar objeto</button></div>';return}
  $("grid").innerHTML=list.map(function(i){
    return'<button class="card'+(i.done?" done":"")+'" type="button" data-id="'+i.id+'"><div class="row"><span class="emoji" aria-hidden="true">'+emoji(i.cat)+'</span><span class="badge '+(i.done?"done":i.type)+'">'+(i.done?"Resuelto":i.type==="found"?"Encontrado":"Perdido")+'</span></div><h3>'+esc(i.title)+'</h3><div class="meta">📍 '+esc(i.loc)+' · '+when(i.date)+'</div><p class="desc">'+esc(i.desc)+'</p></button>'}).join("")}

document.querySelectorAll(".tab").forEach(function(b){b.addEventListener("click",function(){tab=b.dataset.tab;document.querySelectorAll(".tab").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});render()})});
["q","fcat","floc","showDone"].forEach(function(id){$(id).addEventListener("input",render)});

var toastT;
function toast(m){var t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove("show")},3200)}
var lastFocus;
function openOv(id){lastFocus=document.activeElement;$(id).classList.add("open")}
function closeAll(){document.querySelectorAll(".overlay").forEach(function(o){o.classList.remove("open")});if(lastFocus&&lastFocus.focus)lastFocus.focus()}
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeAll()});
document.querySelectorAll(".overlay").forEach(function(o){o.addEventListener("click",function(e){if(e.target===o)closeAll()})});
document.addEventListener("click",function(e){
  if(e.target.closest("[data-close]")){closeAll();return}
  if(e.target.closest("[data-open]")){openForm();return}
  var c=e.target.closest(".card");if(c)openDetail(+c.dataset.id)});
$("openTop").addEventListener("click",openForm);$("openFab").addEventListener("click",openForm);

function openDetail(id){
  var i=items.filter(function(x){return x.id===id})[0];if(!i)return;
  var found=i.type==="found";
  var subj=encodeURIComponent("Objetos Perdidos: "+i.title);
  var body=encodeURIComponent("Hola "+i.name+", te escribo por tu reporte “"+i.title+"” en Objetos Perdidos del campus.");
  $("detail").innerHTML='<button class="x" type="button" data-close aria-label="Cerrar">×</button><div style="font-size:2.4rem" aria-hidden="true">'+emoji(i.cat)+'</div><h2 id="dt">'+esc(i.title)+'</h2><span class="badge '+(i.done?"done":i.type)+'">'+(i.done?"Resuelto":found?"Encontrado":"Perdido")+'</span><p>'+esc(i.desc)+'</p><dl><dt>Lugar</dt><dd>'+esc(i.loc)+'</dd><dt>Fecha</dt><dd>'+when(i.date)+'</dd><dt>Categoría</dt><dd>'+esc(i.cat)+'</dd><dt>Publicó</dt><dd>'+esc(i.name)+'</dd><dt>Contacto</dt><dd>'+esc(i.mail)+'</dd></dl><p class="hint">'+(found?"Si es tuyo, describe una seña que no aparezca en el reporte para confirmar que te pertenece.":"Si lo encontraste, escribe a esta persona y acuerden un lugar público del campus.")+'</p><div class="actions"><a class="btn" href="mailto:'+esc(i.mail)+'?subject='+subj+'&body='+body+'">'+(found?"Es mío, contactar":"Lo encontré, contactar")+'</a><button class="btn ghost" type="button" id="toggleDone">'+(i.done?"Reabrir reporte":"Marcar como resuelto")+'</button></div>';
  $("toggleDone").addEventListener("click",function(){i.done=!i.done;save();render();closeAll();toast(i.done?"Reporte marcado como resuelto":"Reporte reabierto")});
  openOv("ovDetail")}

var F=["title","cat","loc","date","desc","name","mail"];
function setErr(k,m){$("e-"+k).textContent=m||"";$(k).classList.toggle("invalid",!!m);$(k).setAttribute("aria-invalid",m?"true":"false")}
function today(){return iso(new Date())}
function validate(){
  var v={},bad=[];
  F.forEach(function(k){v[k]=$(k).value.trim()});
  var e={};
  if(v.title.length<3)e.title="Escribe al menos 3 caracteres.";
  if(!v.cat)e.cat="Elige una categoría.";
  if(!v.loc)e.loc="Elige un lugar.";
  if(!v.date)e.date="Indica la fecha aproximada.";
  else if(v.date>today())e.date="La fecha no puede ser futura.";
  else if(v.date<ago(180))e.date="Solo se aceptan reportes de los últimos 6 meses.";
  if(v.desc.length<10)e.desc="Describe el objeto con al menos 10 caracteres.";
  if(v.name.length<2)e.name="Escribe tu nombre.";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.mail))e.mail="Ingresa un correo válido, como nombre@universidad.edu.";
  F.forEach(function(k){setErr(k,e[k]);if(e[k])bad.push(k)});
  return{v:v,bad:bad}}
F.forEach(function(k){$(k).addEventListener("input",function(){if($(k).classList.contains("invalid"))validate()})});
function openForm(){
  $("form").reset();$("date").max=today();$("date").value=today();
  F.forEach(function(k){setErr(k,"")});
  openOv("ovForm");setTimeout(function(){$("title").focus()},50)}
$("form").addEventListener("submit",function(ev){
  ev.preventDefault();
  var r=validate();
  if(r.bad.length){$(r.bad[0]).focus();toast("Revisa los campos marcados en rojo");return}
  var type=document.querySelector('input[name="type"]:checked').value;
  items.unshift({id:Date.now(),type:type,title:r.v.title,cat:r.v.cat,loc:r.v.loc,date:r.v.date,desc:r.v.desc,name:r.v.name,mail:r.v.mail,done:false});
  save();
  tab="all";document.querySelectorAll(".tab").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.tab==="all"?"true":"false")});
  $("q").value="";$("fcat").value="";$("floc").value="";
  render();closeAll();toast("¡Listo! Tu reporte ya está publicado")});
render();
})();
