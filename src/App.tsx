import { useEffect, useMemo, useState } from 'react';
import CatalogWorkspace from './CatalogWorkspace';
import {
  Activity, BarChart3, BookOpen, Calculator, CalendarDays, ChevronDown,
  ChevronRight, CircleHelp, ClipboardList, FileSpreadsheet, Folder, FolderOpen,
  Gauge, HardHat, Layers3, MoreHorizontal, PanelLeftClose, Plus, Search,
  Settings2, Table2, TrendingUp, Wallet, Trash2, Pencil, Save, X, Download,
  RefreshCw, Users
} from 'lucide-react';

type RowData = Record<string, string>;
type ModuleDef = { title: string; group: string; description: string; columns: {key:string;label:string;type?:string}[]; rows: RowData[] };

const sections = [
  { title: 'PROYECTOS', items: [{ label: 'Proyectos y presupuestos', icon: FolderOpen }, { label: 'Panel de control', icon: Gauge }] },
  { title: 'CATÁLOGOS GENERALES', items: [{ label: 'Insumos y recursos', icon: Layers3 }, { label: 'Análisis de costos unitarios', icon: Calculator }, { label: 'Unidades e índices', icon: Table2 }, { label: 'Clientes', icon: Users }] },
  { title: 'ELABORACIÓN DEL PRESUPUESTO', items: [{ label: 'Hoja de metrados', icon: FileSpreadsheet }, { label: 'Presupuesto', icon: Wallet }, { label: 'Presupuesto analítico', icon: BookOpen }, { label: 'Procesamiento', icon: Activity }] },
  { title: 'COSTOS INDIRECTOS Y REAJUSTES', items: [{ label: 'Gastos generales', icon: Calculator }, { label: 'Fórmula polinómica', icon: Settings2 }] },
  { title: 'PLANEAMIENTO', items: [{ label: 'Programación Gantt / CPM', icon: CalendarDays }, { label: 'Cronograma valorizado', icon: BarChart3 }] },
  { title: 'EJECUCIÓN Y CONTROL', items: [{ label: 'Valorizaciones mensuales', icon: ClipboardList }, { label: 'Control de avance', icon: TrendingUp }] },
  { title: 'ANÁLISIS Y REPORTES', items: [{ label: 'Curva S y proyecciones', icon: Activity }, { label: 'Reportes', icon: FileSpreadsheet }] },
];

const def = (title:string, group:string, description:string, columns:string[], rows:string[][]): ModuleDef => ({
  title, group, description, columns: columns.map((label,i)=>({key:'c'+i,label})),
  rows: rows.map(row => Object.fromEntries(columns.map((_,i)=>['c'+i,row[i] ?? ''])))
});

const modules: Record<string, ModuleDef> = {
'Proyectos y presupuestos': def('Proyectos y presupuestos','PROYECTOS','Registro maestro de obras y sus presupuestos.', ['Código','Proyecto / obra','Entidad','Ubicación','Estado','Presupuesto (S/)','Plazo (días)'], [
['GME-2026-001','Mejoramiento de vías urbanas – Ayacucho','Municipalidad Provincial','Ayacucho','En elaboración','17264.02','120'],
['GME-2026-002','Mejoramiento de sistema de riego','Gobierno Regional','Huamanga','En estudio','0.00','180']]),
'Panel de control': def('Panel de control','PROYECTOS','Indicadores generales del proyecto activo.', ['Indicador','Valor','Unidad','Observación'], [
['Presupuesto total','17264.02','S/','Costo directo referencial'],['Partidas registradas','6','partidas','Datos de demostración'],['Plazo contractual','120','días','Calendario por definir'],['Avance físico','0.00','%','Sin valorizaciones registradas']]),
'Insumos y recursos': def('Insumos y recursos','CATÁLOGOS GENERALES','Catálogo editable de materiales, mano de obra, equipos y servicios.', ['Código','Descripción del recurso','Tipo','Unidad','Índice unificado','Precio (S/)'], [
['MO-001','Operario','Mano de obra','hh','47','24.80'],['MO-002','Peón','Mano de obra','hh','47','18.40'],['EQ-014','Nivel topográfico','Equipo','hm','37','18.50'],['MA-032','Yeso','Material','kg','21','1.95']]),
'Análisis de costos unitarios': def('Análisis de costos unitarios','CATÁLOGOS GENERALES','Composición de recursos, cuadrillas, rendimiento y costo unitario.', ['Código partida','Partida','Recurso','Unidad','Cuadrilla / cantidad','Precio (S/)','Parcial (S/)'], [
['01.01.01','Trazo y replanteo','Operario','hh','0.1000','24.80','2.48'],['01.01.01','Trazo y replanteo','Peón','hh','0.1000','18.40','1.84'],['01.01.01','Trazo y replanteo','Nivel topográfico','hm','0.0200','18.50','0.37'],['01.01.01','Trazo y replanteo','Yeso','kg','0.0800','1.95','0.16']]),
'Partidas': def('Partidas','CATÁLOGOS GENERALES','Banco general de partidas y especificaciones.', ['Código','Descripción','Unidad','Rendimiento','Familia','Estado'], [
['01.01.01','Trazo y replanteo','m²','300.00','Trabajos preliminares','Activo'],['01.01.02','Cartel de identificación de obra','und','1.00','Trabajos preliminares','Activo'],['02.01.01','Excavación manual en terreno normal','m³','3.00','Movimiento de tierras','Activo']]),
'Unidades e índices': def('Unidades e índices','CATÁLOGOS GENERALES','Administración de unidades de medida e índices unificados.', ['Código','Unidad de medida','Símbolo','Tipo','Índice unificado','Estado'], [
['UND','Unidad','und','Cantidad','—','Activo'],['M2','Metro cuadrado','m²','Área','—','Activo'],['M3','Metro cúbico','m³','Volumen','—','Activo'],['HH','Hora hombre','hh','Tiempo','47','Activo'],['HM','Hora máquina','hm','Tiempo','37','Activo']]),
'Hoja de metrados': def('Hoja de metrados','ELABORACIÓN DEL PRESUPUESTO','Planilla de cálculo de metrados por partida, dimensión y parcial.', ['Ítem','Descripción','Unidad','N° veces','Largo','Ancho','Alto','Parcial'], [
['01.01.01','Trazo y replanteo','m²','1','40.00','20.00','—','800.00'],['01.01.02','Cartel de identificación de obra','und','1','1.00','1.00','1.00','1.00'],['02.01.01','Excavación manual en terreno normal','m³','1','25.10','2.00','2.50','125.50']]),
'Presupuesto': def('Presupuesto','ELABORACIÓN DEL PRESUPUESTO','Estructura jerárquica de títulos, subtítulos y partidas del presupuesto.', ['Código','Descripción','Unidad','Metrado','P. unitario (S/)','Parcial (S/)','Tipo'], [
['01','OBRAS PROVISIONALES','','','','','Título'],['01.01','TRABAJOS PRELIMINARES','','','','','Subtítulo'],['01.01.01','Trazo y replanteo','m²','800.00','4.85','3880.00','Partida'],['01.01.02','Cartel de identificación de obra','und','1.00','685.00','685.00','Partida'],['02','MOVIMIENTO DE TIERRAS','','','','','Título'],['02.01','EXCAVACIONES','','','','','Subtítulo'],['02.01.01','Excavación manual en terreno normal','m³','125.50','38.60','4844.30','Partida'],['02.01.02','Perfilado y compactado de subrasante','m²','640.00','8.25','5280.00','Partida'],['02.02','RELLENOS','','','','','Subtítulo'],['02.02.01','Relleno compactado con material propio','m³','86.40','29.80','2574.72','Partida']]),
'Presupuesto analítico': def('Presupuesto analítico','ELABORACIÓN DEL PRESUPUESTO','Distribución presupuestal por específica, clasificador y componente.', ['Código','Componente / específica','Clasificador','Unidad','Cantidad','Costo (S/)'], [
['2.6.2.3.2.4','Costo de construcción por administración directa','2.6.2.3.2.4','glb','1','17264.02']]),
'Procesamiento': def('Procesamiento','ELABORACIÓN DEL PRESUPUESTO','Herramientas para recalcular, validar y consolidar el presupuesto.', ['Proceso','Alcance','Última ejecución','Resultado'], [
['Recalcular metrados','Todas las partidas','Pendiente','Por procesar'],['Actualizar precios','Catálogo de insumos','Pendiente','Por procesar'],['Recalcular ACU','Análisis unitarios','Pendiente','Por procesar'],['Consolidar presupuesto','Presupuesto general','Pendiente','Por procesar']]),
'Gastos generales': def('Gastos generales','COSTOS INDIRECTOS Y REAJUSTES','Desagregado de gastos generales fijos y variables.', ['Código','Descripción','Clasificación','Base de cálculo','Porcentaje (%)','Importe (S/)'], [
['GG-001','Dirección técnica','Variable','Costo directo','5.00','863.20'],['GG-002','Gastos administrativos','Fijo','Suma alzada','2.00','345.28']]),
'Fórmula polinómica': def('Fórmula polinómica','COSTOS INDIRECTOS Y REAJUSTES','Configuración de monomios, índices unificados y coeficientes de reajuste.', ['Monomio','Índice unificado','Descripción','Coeficiente','Símbolo','Mes base'], [
['K1','47','Mano de obra','0.25','MO','2026-01'],['K2','21','Cemento / materiales','0.35','MAT','2026-01'],['K3','37','Maquinaria y equipo','0.15','EQ','2026-01'],['K4','39','Índice general de precios','0.25','GG','2026-01']]),
'Programación Gantt / CPM': def('Programación Gantt / CPM','PLANEAMIENTO','Actividades, duraciones, precedencias y fechas de programación.', ['Código','Actividad','Duración (días)','Predecesora','Inicio','Fin','Holgura'], [
['A-01','Trabajos preliminares','10','—','2026-01-05','2026-01-14','0'],['A-02','Movimiento de tierras','25','A-01','2026-01-15','2026-02-08','0'],['A-03','Obras de concreto','35','A-02','2026-02-09','2026-03-15','5']]),
'Cronograma valorizado': def('Cronograma valorizado','PLANEAMIENTO','Distribución mensual programada del costo y avance de obra.', ['Partida / actividad','Mes 1 (S/)','Mes 2 (S/)','Mes 3 (S/)','Total (S/)','Peso (%)'], [
['Trabajos preliminares','2500.00','0.00','0.00','2500.00','14.48'],['Movimiento de tierras','1500.00','4200.00','0.00','5700.00','33.01'],['Obras complementarias','0.00','1800.00','7264.02','9064.02','52.51']]),
'Valorizaciones mensuales': def('Valorizaciones mensuales','EJECUCIÓN Y CONTROL','Registro de valorizaciones, amortizaciones, retenciones y pagos.', ['N°','Periodo','Avance anterior (%)','Avance del mes (%)','Avance acumulado (%)','Valorizado (S/)','Estado'], [
['01','2026-01','0.00','0.00','0.00','0.00','Pendiente']]),
'Control de avance': def('Control de avance','EJECUCIÓN Y CONTROL','Seguimiento de avance físico y financiero por partida.', ['Código','Partida / actividad','Programado (%)','Ejecutado (%)','Diferencia (%)','Observación'], [
['01.01.01','Trazo y replanteo','100.00','0.00','-100.00','Sin registro de ejecución'],['02.01.01','Excavación manual','0.00','0.00','0.00','Pendiente']]),
'Curva S y proyecciones': def('Curva S y proyecciones','ANÁLISIS Y REPORTES','Comparación de avance programado, real y proyección de cierre.', ['Periodo','Programado acumulado (%)','Real acumulado (%)','Proyección (%)','Desviación (%)'], [
['Mes 1','15.00','0.00','0.00','-15.00'],['Mes 2','45.00','0.00','0.00','-45.00'],['Mes 3','75.00','0.00','0.00','-75.00'],['Mes 4','100.00','0.00','0.00','-100.00']]),
'Reportes': def('Reportes','ANÁLISIS Y REPORTES','Consulta y preparación de reportes del proyecto.', ['Reporte','Descripción','Formato','Fecha de generación','Acción'], [
['Presupuesto general','Resumen de partidas y costos','PDF / XLSX','—','Generar'],['Relación de insumos','Insumos por tipo e índice unificado','XLSX','—','Generar'],['Análisis unitarios','Recursos y costos por partida','PDF / XLSX','—','Generar'],['Valorización mensual','Avance físico y financiero','PDF / XLSX','—','Generar']])
};

const STORAGE = 'gme-costos-data-v1';
function loadData(): Record<string, RowData[]> {
  try { const saved = localStorage.getItem(STORAGE); return saved ? JSON.parse(saved) : Object.fromEntries(Object.entries(modules).map(([k,v])=>[k,v.rows])); }
  catch { return Object.fromEntries(Object.entries(modules).map(([k,v])=>[k,v.rows])); }
}
function App() {
  const [active,setActive] = useState('Presupuesto');
  const [collapsed,setCollapsed] = useState(false);
  const [query,setQuery] = useState('');
  const [data,setData] = useState<Record<string,RowData[]>>(loadData);
  const [editing,setEditing] = useState<number|null>(null);
  const [draft,setDraft] = useState<RowData>({});
  const [notice,setNotice] = useState('Los datos se guardan en este navegador. Esta versión todavía no sincroniza entre dispositivos.');
  const [project,setProject] = useState('Mejoramiento de vías urbanas – Ayacucho');
  const [projectCode,setProjectCode] = useState('GME-2026-001');
  const [showProjectEdit,setShowProjectEdit] = useState(false);
  const current = modules[active];
  const rows = data[active] || [];
  const filtered = useMemo(()=>rows.filter(r=>Object.values(r).join(' ').toLowerCase().includes(query.toLowerCase())),[rows,query]);
  const itemTotal = rows.reduce((s,r)=>s+(parseFloat((r['c5']||'').replace(/,/g,''))||0),0);
  const budgetTotal = active === 'Presupuesto' ? rows.reduce((s,r)=>s+(r.c6==='Partida' ? parseFloat(r.c5||'0')||0 : 0),0) : itemTotal;
  useEffect(()=>{ localStorage.setItem(STORAGE,JSON.stringify(data)); },[data]);
  const choose = (label:string)=>{setActive(label);setEditing(null);setQuery('');setNotice('');};
  useEffect(()=>{const handler=(event:Event)=>choose((event as CustomEvent<string>).detail);window.addEventListener('gme-catalog-nav',handler);return()=>window.removeEventListener('gme-catalog-nav',handler);},[]);
  const startNew = ()=>{const blank=Object.fromEntries(current.columns.map(c=>[c.key,'']));setDraft(blank);setEditing(-1);};
  const startEdit = (index:number)=>{setDraft({...filtered[index]});setEditing(index);};
  const saveRow = ()=>{if(editing===null)return;const next=[...rows];if(editing===-1)next.push(draft);else{const original=filtered[editing];const at=rows.indexOf(original);if(at>=0)next[at]=draft;}setData({...data,[active]:next});setEditing(null);setNotice('Registro guardado correctamente en este navegador.');};
  const deleteRow = (row:RowData)=>{if(!confirm('¿Eliminar este registro?'))return;setData({...data,[active]:rows.filter(r=>r!==row)});setEditing(null);};
  const exportCsv = ()=>{const header=current.columns.map(c=>c.label).join(';');const body=rows.map(r=>current.columns.map(c=>'"'+(r[c.key]||'').replace(/"/g,'""')+'"').join(';')).join('\n');const blob=new Blob(['\ufeff'+header+'\n'+body],{type:'text/csv;charset=utf-8;'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=active.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.csv';a.click();URL.revokeObjectURL(url);};
  const resetModule = ()=>{if(!confirm('¿Restaurar los datos demostrativos de este módulo?'))return;setData({...data,[active]:modules[active].rows});setNotice('Se restauraron los datos demostrativos del módulo.');};
  return <div className="app-shell">
    <header className="topbar"><div className="brand"><div className="brand-mark">G</div><div><strong>GME</strong><span>COSTOS Y PRESUPUESTOS</span></div></div><div className="top-context"><span className="crumb-muted">GME CONSTRUCTORES S.A.C.</span><ChevronRight size={14}/><strong>{project}</strong><ChevronRight size={14}/><span>{active}</span></div><div className="top-actions"><span className="local-pill"><i/> MODO LOCAL</span><button className="icon-button" title="Ayuda" onClick={()=>setNotice('Use el menú para abrir módulos. Puede crear, editar y eliminar registros; los cambios se guardan localmente en este navegador.')}><CircleHelp size={17}/></button><button className="user-chip"><span>GV</span><b>Administrador</b><ChevronDown size={14}/></button></div></header>
    <div className="workspace"><aside className={'sidebar '+(collapsed?'sidebar-small':'')}><div className="sidebar-heading"><span>ÁREA DE TRABAJO</span><button onClick={()=>setCollapsed(!collapsed)} title="Contraer menú"><PanelLeftClose size={16}/></button></div><div className="sidebar-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar registro..."/></div><div className="nav-scroll">{sections.map(section=><div className="nav-section" key={section.title}>{!collapsed&&<div className="section-label">{section.title}</div>}{section.items.map(item=><button key={item.label} className={'nav-item '+(active===item.label?'active':'')} onClick={()=>choose(item.label)} title={item.label}><item.icon size={17}/>{!collapsed&&<span>{item.label}</span>}</button>)}</div>)}</div>{!collapsed&&<div className="sidebar-footer"><div className="footer-avatar">G</div><div><b>GME Constructores</b><small>Espacio de trabajo local</small></div><MoreHorizontal size={17}/></div>}</aside>
    <main className="main-area"><div className="project-strip"><div className="project-title"><div className="project-icon"><HardHat size={19}/></div><div><small>PROYECTO ACTIVO</small><strong>{project}</strong></div><span className="status-tag">EN ELABORACIÓN</span><button className="edit-project-btn" onClick={()=>setShowProjectEdit(!showProjectEdit)}><Pencil size={13}/></button></div><div className="project-meta"><span><small>CÓDIGO</small><b>{projectCode}</b></span><span><small>ENTIDAD</small><b>Municipalidad Provincial</b></span><span><small>MONEDA</small><b>S/ Soles</b></span></div></div>
    {showProjectEdit&&<div className="project-edit"><label>Nombre del proyecto <input value={project} onChange={e=>setProject(e.target.value)}/></label><label>Código <input value={projectCode} onChange={e=>setProjectCode(e.target.value)}/></label><button className="btn primary" onClick={()=>setShowProjectEdit(false)}><Save size={14}/> Aplicar</button></div>}
    <div className="tabbar"><div className="tabs"><button className={'tab '+(active==='Presupuesto'?'active':'')} onClick={()=>choose('Presupuesto')}><Table2 size={15}/> Presupuesto</button><button className={'tab '+(active==='Hoja de metrados'?'active':'')} onClick={()=>choose('Hoja de metrados')}><FileSpreadsheet size={15}/> Hoja de metrados</button><button className={'tab '+(active==='Análisis de costos unitarios'?'active':'')} onClick={()=>choose('Análisis de costos unitarios')} ><Calculator size={15}/> Partidas y ACU</button></div><div className="tab-tools"><span>Guardado local automático</span><button className="icon-button" onClick={resetModule} title="Restaurar módulo"><RefreshCw size={15}/></button></div></div>
    {['Insumos y recursos','Análisis de costos unitarios','Unidades e índices','Clientes'].includes(active)?<CatalogWorkspace active={active}/>:<div className="content-area">{notice&&<div className="notice"><span>{notice}</span><button onClick={()=>setNotice('')}><X size={14}/></button></div>}
    <div className="page-heading"><div><div className="eyebrow">{current.group} · GME CONSTRUCTORES S.A.C.</div><h1>{current.title}</h1><p>{current.description}</p></div><div className="heading-actions"><button className="btn secondary" onClick={exportCsv}><Download size={15}/> Exportar CSV</button><button className="btn secondary" onClick={resetModule}><RefreshCw size={14}/> Restaurar</button><button className="btn primary" onClick={startNew}><Plus size={16}/> Nuevo registro</button></div></div>
    <div className="summary-grid"><div className="summary-card"><div className="summary-icon blue"><Wallet size={18}/></div><div><small>{active==='Presupuesto'?'Costo directo (S/)':'Registros'}</small><strong>{active==='Presupuesto'?budgetTotal.toLocaleString('es-PE',{minimumFractionDigits:2,maximumFractionDigits:2}):rows.length.toString().padStart(2,'0')}</strong><em>{active==='Presupuesto'?'Suma de partidas del presupuesto':'Elementos en este módulo'}</em></div></div><div className="summary-card"><div className="summary-icon violet"><Layers3 size={18}/></div><div><small>Filas visibles</small><strong>{filtered.length}</strong><em>Según búsqueda actual</em></div></div><div className="summary-card"><div className="summary-icon amber"><Calculator size={18}/></div><div><small>Proyecto activo</small><strong>{projectCode}</strong><em>Presupuesto de trabajo</em></div></div><div className="summary-card"><div className="summary-icon green"><Activity size={18}/></div><div><small>Estado de datos</small><strong>Editable</strong><em>Almacenamiento local</em></div></div></div>
    <section className="data-panel"><div className="panel-toolbar"><div className="panel-title"><div className="panel-heading-icon"><Table2 size={16}/></div><div><strong>{current.title}</strong><small>{rows.length} registros · seleccione editar para modificar cada fila</small></div></div><div className="toolbar-actions"><span className="view-label">GESTIÓN DE REGISTROS</span><button className="btn compact secondary" onClick={()=>setQuery('')}><X size={13}/> Limpiar búsqueda</button></div></div>
    {editing!==null&&<div className="editor-box"><div className="editor-title"><strong>{editing===-1?'Nuevo registro':'Editar registro'}</strong><button className="icon-button" onClick={()=>setEditing(null)}><X size={15}/></button></div><div className="editor-grid">{current.columns.map(c=><label key={c.key}>{c.label}<input value={draft[c.key]||''} onChange={e=>setDraft({...draft,[c.key]:e.target.value})} /></label>)}</div><div className="editor-actions"><button className="btn secondary" onClick={()=>setEditing(null)}>Cancelar</button><button className="btn primary" onClick={saveRow}><Save size={14}/> Guardar registro</button></div></div>}
    <div className="table-wrap"><table className="budget-table editable-table"><thead><tr>{current.columns.map(c=><th key={c.key}>{c.label.toUpperCase()}</th>)}<th className="actions-head">ACCIONES</th></tr></thead><tbody>{filtered.map((row,index)=><tr key={index}>{current.columns.map(c=><td key={c.key} className={c.label.toLowerCase().includes('costo')||c.label.toLowerCase().includes('precio')||c.label.toLowerCase().includes('parcial')?'numeric':''}>{row[c.key]||'—'}</td>)}<td className="row-actions"><button className="row-action" title="Editar" onClick={()=>startEdit(index)}><Pencil size={14}/></button><button className="row-action danger" title="Eliminar" onClick={()=>deleteRow(row)}><Trash2 size={14}/></button></td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty-state">No hay registros que coincidan con la búsqueda. Puede crear uno nuevo.</div>}</div>
    <div className="table-summary"><span><b>{rows.length} registros</b> · {current.columns.length} campos configurados</span><strong>DATOS DEL MÓDULO <b>{active.toUpperCase()}</b></strong></div></section>
    <div className="module-help"><strong>Edición:</strong> utilice el lápiz para modificar una fila, «Nuevo registro» para agregar datos y la papelera para eliminar. Los cambios se conservan en el almacenamiento local del navegador.</div>
    <footer className="work-footer"><span>GME COSTOS Y PRESUPUESTOS <b>·</b> Prototipo funcional 0.2.0</span><span>Datos locales · Sin conexión a base de datos</span></footer></div>}</main></div></div>;
}
export default App;
