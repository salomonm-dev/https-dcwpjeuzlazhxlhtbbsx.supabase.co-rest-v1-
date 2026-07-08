
const url="TU URL";

const key="TU ANON KEY";

const supabase=supabase.createClient(url,key);

async function cargarRegion(){

let {data}=await supabase

.from("catalogo")

.select("region");

let regiones=[...new Set(data.map(x=>x.region))];

let r=document.getElementById("region");

r.innerHTML="";

regiones.forEach(i=>{

r.innerHTML+=`<option>${i}</option>`;

});

cargarMunicipios();

}

async function cargarMunicipios(){

let region=document.getElementById("region").value;

let {data}=await supabase

.from("catalogo")

.select("municipio")

.eq("region",region);

let municipios=[...new Set(data.map(x=>x.municipio))];

let m=document.getElementById("municipio");

m.innerHTML="";

municipios.forEach(i=>{

m.innerHTML+=`<option>${i}</option>`;

});

cargarNombres();

}

async function cargarNombres(){

let municipio=document.getElementById("municipio").value;

let {data}=await supabase

.from("catalogo")

.select("nombre")

.eq("municipio",municipio);

let n=document.getElementById("nombre");

n.innerHTML="";

data.forEach(i=>{

n.innerHTML+=`<option>${i.nombre}</option>`;

});

}

document.getElementById("region").onchange=cargarMunicipios;

document.getElementById("municipio").onchange=cargarNombres;

cargarRegion();

async function guardar(){

await supabase

.from("respuestas")

.insert({

region:document.getElementById("region").value,

municipio:document.getElementById("municipio").value,

nombre:document.getElementById("nombre").value,

actividad:document.getElementById("actividad").value,

atencion:document.getElementById("atencion").value,

folio:document.getElementById("folio").value

});

alert("Información guardada");

document.getElementById("folio").value="";

}