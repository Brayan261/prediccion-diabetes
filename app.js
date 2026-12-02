import {puntuar} from './clasificar.js';
const $ = id => document.getElementById(id);
const tabs = document.querySelectorAll('[data-panel]');
function abrir(id) {
  tabs.forEach(b => {const activo=b.dataset.panel===id; $(b.dataset.panel).hidden=!activo; b.setAttribute('aria-pressed',String(activo));});
}
tabs.forEach(b => b.onclick=()=>abrir(b.dataset.panel));
abrir('doc');
const campos=['Embarazos','Glucosa a las 2 h (mg/dL)','Presión diastólica (mmHg)','Pliegue tricipital (mm)','Insulina a las 2 h (µU/mL)','IMC (kg/m²)','Índice de pedigrí de diabetes','Edad (años)'];
const inputs=campos.map((nombre,i)=>{
 const label=document.createElement('label'), input=document.createElement('input');
 label.textContent=nombre; input.type='number'; input.step=[0,7].includes(i)?'1':'any';input.min=i===7?'21':'0';input.required=[0,6,7].includes(i);label.append(input);$('form').append(label);return input;
});
try {
 const respuesta=await fetch('modelo.json'); if(!respuesta.ok)throw Error();
 const modelo=await respuesta.json();
 const [[tn,fp],[fn,tp]]=modelo.matriz;
 const pct=n=>(n*100).toFixed(2).replace('.',',')+' %';
 $('metricas').textContent='Exactitud '+pct((tn+tp)/modelo.prueba)+' · Sensibilidad '+pct(tp/(tp+fn))+' · Especificidad '+pct(tn/(tn+fp))+' · AUC '+modelo.auc.toFixed(3)+'.';
 for(const i of [0,1]) $('e'+i).onclick=()=>{inputs.forEach((v,j)=>v.value=modelo.ejemplos[i].valores[j]??'');$('resultado').textContent='';};
 $('form').oninput=()=>$('resultado').textContent='';
 $('form').onsubmit=e=>{e.preventDefault();try{const p=puntuar(inputs.map(v=>v.value===''?null:v.valueAsNumber),modelo);$('resultado').textContent='Clase '+(p>=0.5?'1 · Positiva':'0 · Negativa')+' | Puntuación '+p.toFixed(4);}catch(error){$('resultado').textContent=error.message;}};
 $('verificar').onclick=()=>{$('tests').textContent=modelo.ejemplos.map((e,i)=>'Ejemplo '+('AB'[i])+': '+(Math.abs(puntuar(e.valores,modelo)-e.esperado)<1e-10?'correcto':'falló')+' (referencia Python '+e.esperado.toFixed(4)+')').join(' · ');};
} catch { $('metricas').textContent=$('resultado').textContent='No se pudo cargar el modelo. Recarga la página desde el servidor web.'; }
