import { useEffect, useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Search, Save, X, Link2, RefreshCw, Package, Ruler, Calculator, AlertTriangle } from 'lucide-react';

type Unit = { id:string; code:string; name:string; symbol:string; dimension:string };
type Resource = { id:string; code:string; name:string; type:string; unitId:string; index:string; price:number; brand:string; active:boolean };
type AcuItem = { resourceId:string; quantity:number };
type Acu = { id:string; code:string; name:string; unitId:string; family:string; performance:number; crew:string; items:AcuItem[] };
type CatalogData = { units:Unit[]; resources:Resource[]; acus:Acu[] };
const KEY='gme-catalogs-relational-v1';
const seed:CatalogData={
 units:[
  {id:'u-und',code:'UND',name:'Unidad',symbol:'und',dimension:'Cantidad'},
  {id:'u-m2',code:'M2',name:'Metro cuadrado',symbol:'m²',dimension:'Área'},
  {id:'u-m3',code:'M3',name:'Metro cúbico',symbol:'m³',dimension:'Volumen'},
  {id:'u-kg',code:'KG',name:'Kilogramo',symbol:'kg',dimension:'Masa'},
  {id:'u-hh',code:'HH',name:'Hora hombre',symbol:'hh',dimension:'Tiempo'},
  {id:'u-hm',code:'HM',name:'Hora máquina',symbol:'hm',dimension:'Tiempo'},
  {id:'u-glb',code:'GLB',name:'Global',symbol:'glb',dimension:'Cantidad'}
 ],
 resources:[
  {id:'r-op',code:'MO-001',name:'Operario',type:'Mano de obra',unitId:'u-hh',index:'47',price:24.8,brand:'',active:true},
  {id:'r-pe',code:'MO-002',name:'Peón',type:'Mano de obra',unitId:'u-hh',index:'47',price:18.4,brand:'',active:true},
  {id:'r-niv',code:'EQ-014',name:'Nivel topográfico',type:'Equipo',unitId:'u-hm',index:'37',price:18.5,brand:'',active:true},
  {id:'r-yes',code:'MA-032',name:'Yeso',type:'Material',unitId:'u-kg',index:'21',price:1.95,brand:'',active:true}
 ],
 acus:[
  {id:'a-trazo',code:'01.01.01',name:'Trazo y replanteo',unitId:'u-m2',family:'Trabajos preliminares',performance:300,crew:'1 operario + 1 peón',items:[{resourceId:'r-op',quantity:0.1},{resourceId:'r-pe',quantity:0.1},{resourceId:'r-niv',quantity:0.02},{resourceId:'r-yes',quantity:0.08}]}
 ]
};
const uid=()=>Math.random().toString(36).slice(2,10);
const money=(n:number)=>n.toLocaleString('es-PE',{minimumFractionDigits:2,maximumFractionDigits:2});
const emptyData=():CatalogData=>JSON.parse(JSON.stringify(seed));
export default function CatalogWorkspace({active}:{active:string}) {
 const [db,setDb]=useState<CatalogData>(()=>{try{const v=localStorage.getItem(KEY);return v?JSON.parse(v):emptyData()}catch{return emptyData()}});
 const [search,setSearch]=useState(''); const [notice,setNotice]=useState(''); const [form,setForm]=useState<any>(null); const [acuLines,setAcuLines]=useState<AcuItem[]>([]);
 useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(db))},[db]);
 const unit=(id:string)=>db.units.find(x=>x.id===id);
 const resource=(id:string)=>db.resources.find(x=>x.id===id);
 const acuCost=(a:Acu)=>a.items.reduce((s,l)=>s+l.quantity*(resource(l.resourceId)?.price||0),0);
 const title=active==='Insumos y recursos'?'Insumos y recursos':active==='Unidades e índices'?'Unidades de medida e índices':'Análisis de costos unitarios';
 const isUnits=active==='Unidades e índices', isResources=active==='Insumos y recursos';
 const list=useMemo(()=>{const q=search.toLowerCase();return isUnits?db.units.filter(x=>Object.values(x).join(' ').toLowerCase().includes(q)):isResources?db.resources.filter(x=>Object.values(x).join(' ').toLowerCase().includes(q)):db.acus.filter(x=>(x.code+' '+x.name+' '+x.family).toLowerCase().includes(q))},[db,search,isUnits,isResources]);
 const startNew=()=>{setForm(isUnits?{id:'',code:'',name:'',symbol:'',dimension:'Cantidad'}:isResources?{id:'',code:'',name:'',type:'Material',unitId:db.units[0]?.id||'',index:'',price:'',brand:'',active:true}:{id:'',code:'',name:'',unitId:db.units[1]?.id||db.units[0]?.id||'',family:'',performance:'',crew:''});setAcuLines([])};
 const startEdit=(v:any)=>{setForm({...v,price:v.price===undefined?'':String(v.price),performance:v.performance===undefined?'':String(v.performance)});if(!isUnits&&!isResources)setAcuLines(v.items.map((x:AcuItem)=>({...x})))};
 const save=()=>{if(!form.code?.trim()||!form.name?.trim()){setNotice('Complete el código y la descripción.');return}
  if(isUnits){const duplicate=db.units.some(x=>x.id!==form.id&&(x.code.toLowerCase()===form.code.toLowerCase()||x.symbol.toLowerCase()===form.symbol.toLowerCase()));if(duplicate){setNotice('Ya existe una unidad con ese código o símbolo.');return}const v={...form,id:form.id||uid()};setDb(d=>({...d,units:form.id?d.units.map(x=>x.id===form.id?v:x):[...d.units,v]}))}
  else if(isResources){if(!unit(form.unitId)){setNotice('Seleccione una unidad válida.');return}const v={...form,id:form.id||uid(),price:Number(form.price)||0};setDb(d=>({...d,resources:form.id?d.resources.map(x=>x.id===form.id?v:x):[...d.resources,v]}))}
  else {if(!unit(form.unitId)){setNotice('Seleccione la unidad de la partida.');return}if(acuLines.length===0){setNotice('Agregue al menos un recurso al análisis.');return}const v={...form,id:form.id||uid(),performance:Number(form.performance)||0,items:acuLines};setDb(d=>({...d,acus:form.id?d.acus.map(x=>x.id===form.id?v:x):[...d.acus,v]}))}
  setForm(null);setNotice('Registro guardado. Las relaciones y costos se recalcularon en este navegador.');
 };
 const remove=(v:any)=>{if(isUnits&&db.resources.some(x=>x.unitId===v.id)||isUnits&&db.acus.some(x=>x.unitId===v.id)){setNotice('No se puede eliminar: la unidad está siendo utilizada por insumos o ACU.');return}if(isResources&&db.acus.some(a=>a.items.some(i=>i.resourceId===v.id))){setNotice('No se puede eliminar: el insumo forma parte de uno o más ACU.');return}if(!confirm('¿Eliminar este registro?'))return;setDb(d=>isUnits?({...d,units:d.units.filter(x=>x.id!==v.id)}):isResources?({...d,resources:d.resources.filter(x=>x.id!==v.id)}):({...d,acus:d.acus.filter(x=>x.id!==v.id)}))};
 const addLine=()=>setAcuLines(v=>[...v,{resourceId:db.resources[0]?.id||'',quantity:0}]);
 const updateLine=(i:number,key:keyof AcuItem,value:string)=>setAcuLines(v=>v.map((x,n)=>n===i?{...x,[key]:key==='quantity'?Number(value):value}:x));
 const rows=list as any[];
 const totalResources=db.resources.length, totalUnits=db.units.length, totalAcus=db.acus.length;
 return <div className="content-area catalog-workspace">
  <div className="page-heading"><div><div className="eyebrow">CATÁLOGOS GENERALES · BASE MAESTRA RELACIONADA</div><h1>{title}</h1><p>Catálogos vinculados por identificadores; los costos unitarios consultan directamente los precios del catálogo de insumos.</p></div><div className="heading-actions"><button className="btn secondary" onClick={()=>{if(confirm('¿Restaurar los catálogos de demostración?')){setDb(emptyData());setNotice('Catálogos demostrativos restaurados.')}}}><RefreshCw size={14}/> Restaurar demo</button><button className="btn primary" onClick={startNew}><Plus size={16}/> Nuevo registro</button></div></div>
  {notice&&<div className="notice"><span>{notice}</span><button onClick={()=>setNotice('')}><X size={14}/></button></div>}
  <div className="catalog-stats"><div><Package/><span><b>{totalResources}</b><small>Insumos registrados</small></span></div><div><Ruler/><span><b>{totalUnits}</b><small>Unidades maestras</small></span></div><div><Calculator/><span><b>{totalAcus}</b><small>Análisis unitarios</small></span></div><div><Link2/><span><b>Enlazados</b><small>Relaciones por ID</small></span></div></div>
  <div className="catalog-tabs">{[['Insumos y recursos',totalResources],['Análisis de costos unitarios',totalAcus],['Unidades e índices',totalUnits]].map(([n,c])=><button key={String(n)} className={active===n?'selected':''} onClick={()=>window.dispatchEvent(new CustomEvent('gme-catalog-nav',{detail:n}))}>{n}<b>{c}</b></button>)}</div>
  <div className="catalog-toolbar"><div><strong>{title}</strong><small>{rows.length} registros visibles</small></div><label><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar código o descripción"/></label></div>
  {form&&<div className="catalog-editor"><div className="editor-title"><strong>{form.id?'Editar registro':'Nuevo registro'}</strong><button className="icon-button" onClick={()=>setForm(null)}><X size={15}/></button></div>
   {isUnits?<div className="catalog-form-grid"><label>Código<input value={form.code} onChange={e=>setForm({...form,code:e.target.value.toUpperCase()})}/></label><label>Nombre<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Símbolo<input value={form.symbol} onChange={e=>setForm({...form,symbol:e.target.value})}/></label><label>Dimensión<select value={form.dimension} onChange={e=>setForm({...form,dimension:e.target.value})}>{['Cantidad','Longitud','Área','Volumen','Masa','Tiempo','Porcentaje','Otros'].map(x=><option>{x}</option>)}</select></label></div>
   :isResources?<div className="catalog-form-grid"><label>Código<input value={form.code} onChange={e=>setForm({...form,code:e.target.value.toUpperCase()})}/></label><label>Descripción<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Tipo<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>{['Material','Mano de obra','Equipo','Herramienta','Subcontrato','Servicio'].map(x=><option>{x}</option>)}</select></label><label>Unidad<select value={form.unitId} onChange={e=>setForm({...form,unitId:e.target.value})}>{db.units.map(x=><option value={x.id}>{x.symbol} — {x.name}</option>)}</select></label><label>Índice unificado<input value={form.index} onChange={e=>setForm({...form,index:e.target.value})} placeholder="Código IU"/></label><label>Precio unitario (S/)<input type="number" min="0" step="0.0001" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></label><label>Marca / especificación<input value={form.brand} onChange={e=>setForm({...form,brand:e.target.value})}/></label></div>
   :<><div className="catalog-form-grid"><label>Código de partida<input value={form.code} onChange={e=>setForm({...form,code:e.target.value})}/></label><label>Descripción de partida<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Unidad de la partida<select value={form.unitId} onChange={e=>setForm({...form,unitId:e.target.value})}>{db.units.map(x=><option value={x.id}>{x.symbol} — {x.name}</option>)}</select></label><label>Familia<input value={form.family} onChange={e=>setForm({...form,family:e.target.value})}/></label><label>Rendimiento<input type="number" min="0" step="0.01" value={form.performance} onChange={e=>setForm({...form,performance:e.target.value})}/></label><label>Cuadrilla / composición<input value={form.crew} onChange={e=>setForm({...form,crew:e.target.value})}/></label></div><div className="acu-lines-head"><strong>Composición de recursos</strong><button className="btn secondary compact" onClick={addLine}><Plus size={13}/> Agregar insumo</button></div>{acuLines.map((l,i)=><div className="acu-line" key={i}><select value={l.resourceId} onChange={e=>updateLine(i,'resourceId',e.target.value)}>{db.resources.map(x=><option value={x.id}>{x.code} · {x.name} ({unit(x.unitId)?.symbol})</option>)}</select><label>Cantidad / coeficiente<input type="number" min="0" step="0.000001" value={l.quantity} onChange={e=>updateLine(i,'quantity',e.target.value)}/></label><span>Precio: S/ {money(resource(l.resourceId)?.price||0)}</span><b>S/ {money(l.quantity*(resource(l.resourceId)?.price||0))}</b><button className="row-action danger" onClick={()=>setAcuLines(v=>v.filter((_,n)=>n!==i))}><Trash2 size={14}/></button></div>)}<div className="acu-total">Costo directo unitario calculado <b>S/ {money(acuLines.reduce((s,l)=>s+l.quantity*(resource(l.resourceId)?.price||0),0))}</b></div></>}
   <div className="editor-actions"><button className="btn secondary" onClick={()=>setForm(null)}>Cancelar</button><button className="btn primary" onClick={save}><Save size={14}/> Guardar</button></div></div>}
  <div className="data-panel"><div className="table-wrap"><table className="budget-table editable-table"><thead><tr>{(isUnits?['Código','Unidad','Símbolo','Dimensión','Usos']:isResources?['Código','Descripción del recurso','Tipo','Unidad','Índice unificado','Precio unitario (S/)','Estado']:['Código','Partida / análisis','Unidad','Familia','Rendimiento','Recursos','Costo unitario (S/)']).map(x=><th key={x}>{x.toUpperCase()}</th>)}<th className="actions-head">ACCIONES</th></tr></thead><tbody>{rows.map(v=><tr key={v.id}>{isUnits?<><td>{v.code}</td><td>{v.name}</td><td>{v.symbol}</td><td>{v.dimension}</td><td>{db.resources.filter(x=>x.unitId===v.id).length+db.acus.filter(x=>x.unitId===v.id).length}</td></>:isResources?<><td>{v.code}</td><td>{v.name}</td><td>{v.type}</td><td>{unit(v.unitId)?.symbol||'Unidad no encontrada'}</td><td>{v.index||'—'}</td><td className="numeric">S/ {money(v.price)}</td><td>{v.active?'Activo':'Inactivo'}</td></>:<><td>{v.code}</td><td>{v.name}</td><td>{unit(v.unitId)?.symbol||'—'}</td><td>{v.family||'—'}</td><td className="numeric">{v.performance}</td><td>{v.items.length} recursos</td><td className="numeric">S/ {money(acuCost(v))}</td></>}<td className="row-actions"><button className="row-action" onClick={()=>startEdit(v)} title="Editar"><Pencil size={14}/></button><button className="row-action danger" onClick={()=>remove(v)} title="Eliminar"><Trash2 size={14}/></button></td></tr>)}</tbody></table>{rows.length===0&&<div className="empty-state">No hay registros. Cree el primero con «Nuevo registro».</div>}</div></div>
  {!isUnits&&!isResources&&<div className="module-help"><strong>Regla de cálculo:</strong> costo unitario = suma de (coeficiente del recurso × precio vigente del insumo). El rendimiento se almacena como dato técnico del análisis; no se vuelve a dividir automáticamente para evitar alterar coeficientes que ya estén expresados por unidad de partida.</div>}
  <div className="catalog-relations"><AlertTriangle size={16}/><span><b>Integridad de catálogo:</b> las unidades e insumos referenciados no se pueden eliminar mientras tengan dependencias. Cambiar un precio se refleja en el costo de los ACU asociados.</span></div>
  <footer className="work-footer"><span>GME COSTOS Y PRESUPUESTOS · CATÁLOGOS RELACIONADOS</span><span>Persistencia local del navegador · Sin backend</span></footer>
 </div>
}
