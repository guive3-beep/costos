import { useMemo, useState } from 'react';
import {
  Activity, BarChart3, BookOpen, Calculator, CalendarDays, ChevronDown,
  ChevronRight, CircleHelp, ClipboardList, Clock3, Command, FileSpreadsheet,
  Folder, FolderOpen, Gauge, HardHat, Layers3, Menu, MoreHorizontal,
  PanelLeftClose, Plus, Search, Settings2, Table2, TrendingUp, Users,
  Wallet, X
} from 'lucide-react';

type Section = { title: string; items: { label: string; icon: typeof Folder }[] };

const sections: Section[] = [
  { title: 'PROYECTOS', items: [
    { label: 'Proyectos y presupuestos', icon: FolderOpen },
    { label: 'Panel de control', icon: Gauge },
  ]},
  { title: 'CATÁLOGOS GENERALES', items: [
    { label: 'Insumos y recursos', icon: Layers3 },
    { label: 'Análisis de costos unitarios', icon: Calculator },
    { label: 'Partidas', icon: ClipboardList },
    { label: 'Unidades e índices', icon: Table2 },
  ]},
  { title: 'ELABORACIÓN DEL PRESUPUESTO', items: [
    { label: 'Hoja de metrados', icon: FileSpreadsheet },
    { label: 'Presupuesto', icon: Wallet },
    { label: 'Presupuesto analítico', icon: BookOpen },
    { label: 'Procesamiento', icon: Activity },
  ]},
  { title: 'COSTOS INDIRECTOS Y REAJUSTES', items: [
    { label: 'Gastos generales', icon: Calculator },
    { label: 'Fórmula polinómica', icon: Command },
  ]},
  { title: 'PLANEAMIENTO', items: [
    { label: 'Programación Gantt / CPM', icon: CalendarDays },
    { label: 'Cronograma valorizado', icon: BarChart3 },
  ]},
  { title: 'EJECUCIÓN Y CONTROL', items: [
    { label: 'Valorizaciones mensuales', icon: ClipboardList },
    { label: 'Control de avance', icon: TrendingUp },
  ]},
  { title: 'ANÁLISIS Y REPORTES', items: [
    { label: 'Curva S y proyecciones', icon: Activity },
    { label: 'Reportes', icon: FileSpreadsheet },
  ]},
];

const initialRows = [
  { code: '01', description: 'OBRAS PROVISIONALES', unit: '', qty: '', price: '', total: '', level: 0, kind: 'group' },
  { code: '01.01', description: 'TRABAJOS PRELIMINARES', unit: '', qty: '', price: '', total: '', level: 1, kind: 'group' },
  { code: '01.01.01', description: 'Trazo y replanteo', unit: 'm²', qty: '800.00', price: '4.85', total: '3,880.00', level: 2, kind: 'item' },
  { code: '01.01.02', description: 'Cartel de identificación de obra', unit: 'und', qty: '1.00', price: '685.00', total: '685.00', level: 2, kind: 'item' },
  { code: '02', description: 'MOVIMIENTO DE TIERRAS', unit: '', qty: '', price: '', total: '', level: 0, kind: 'group' },
  { code: '02.01', description: 'EXCAVACIONES', unit: '', qty: '', price: '', total: '', level: 1, kind: 'group' },
  { code: '02.01.01', description: 'Excavación manual en terreno normal', unit: 'm³', qty: '125.50', price: '38.60', total: '4,844.30', level: 2, kind: 'item' },
  { code: '02.01.02', description: 'Perfilado y compactado de subrasante', unit: 'm²', qty: '640.00', price: '8.25', total: '5,280.00', level: 2, kind: 'item' },
  { code: '02.02', description: 'RELLENOS', unit: '', qty: '', price: '', total: '', level: 1, kind: 'group' },
  { code: '02.02.01', description: 'Relleno compactado con material propio', unit: 'm³', qty: '86.40', price: '29.80', total: '2,574.72', level: 2, kind: 'item' },
];

const resources = [
  { code: 'MO-001', name: 'Operario', unit: 'hh', quantity: '0.1000', price: '24.80', total: '2.48' },
  { code: 'MO-002', name: 'Peón', unit: 'hh', quantity: '0.1000', price: '18.40', total: '1.84' },
  { code: 'EQ-014', name: 'Nivel topográfico', unit: 'hm', quantity: '0.0200', price: '18.50', total: '0.37' },
  { code: 'MA-032', name: 'Yeso', unit: 'kg', quantity: '0.0800', price: '1.95', total: '0.16' },
];

function App() {
  const [active, setActive] = useState('Presupuesto');
  const [collapsed, setCollapsed] = useState(false);
  const [treeOpen, setTreeOpen] = useState(true);
  const [selected, setSelected] = useState('01.01.01');
  const [query, setQuery] = useState('');
  const [showDetails, setShowDetails] = useState(true);
  const [notice, setNotice] = useState('');
  const filteredRows = useMemo(() => initialRows.filter(r =>
    (r.code + ' ' + r.description).toLowerCase().includes(query.toLowerCase())
  ), [query]);
  const selectedRow = initialRows.find(r => r.code === selected);
  const total = '17,264.02';

  const choose = (label: string) => {
    setActive(label);
    setNotice(label === 'Presupuesto' ? '' : 'Módulo preparado para su siguiente etapa de desarrollo. Esta versión utiliza datos locales de demostración.');
  };

  return <div className="app-shell">
    <header className="topbar">
      <div className="brand">
        <div className="brand-mark">G</div>
        <div><strong>GME</strong><span>COSTOS Y PRESUPUESTOS</span></div>
      </div>
      <div className="top-context"><span className="crumb-muted">GME CONSTRUCTORES S.A.C.</span><ChevronRight size={14}/><strong>Obras de infraestructura vial</strong><ChevronRight size={14}/><span>Presupuesto de obra</span></div>
      <div className="top-actions">
        <span className="local-pill"><i/> MODO LOCAL</span>
        <button className="icon-button" title="Ayuda"><CircleHelp size={17}/></button>
        <button className="user-chip"><span>GV</span><b>Administrador</b><ChevronDown size={14}/></button>
      </div>
    </header>

    <div className="workspace">
      <aside className={`sidebar ${collapsed ? 'sidebar-small' : ''}`}>
        <div className="sidebar-heading"><span>ÁREA DE TRABAJO</span><button onClick={() => setCollapsed(!collapsed)} title="Contraer menú"><PanelLeftClose size={16}/></button></div>
        <div className="sidebar-search"><Search size={15}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar módulo o partida..."/></div>
        <div className="nav-scroll">
          {sections.map(section => <div className="nav-section" key={section.title}>
            {!collapsed && <div className="section-label">{section.title}</div>}
            {section.items.map(item => <button key={item.label} className={`nav-item ${active === item.label ? 'active' : ''}`} onClick={() => choose(item.label)} title={item.label}>
              <item.icon size={17}/>{!collapsed && <span>{item.label}</span>}
            </button>)}
          </div>)}
        </div>
        {!collapsed && <div className="sidebar-footer"><div className="footer-avatar">G</div><div><b>GME Constructores</b><small>Espacio de trabajo local</small></div><MoreHorizontal size={17}/></div>}
      </aside>

      <main className="main-area">
        <div className="project-strip">
          <div className="project-title"><div className="project-icon"><HardHat size={19}/></div><div><small>PROYECTO ACTIVO</small><strong>Mejoramiento de vías urbanas – Ayacucho</strong></div><span className="status-tag">EN ELABORACIÓN</span></div>
          <div className="project-meta"><span><small>CÓDIGO</small><b>GME-2026-001</b></span><span><small>ENTIDAD</small><b>Municipalidad Provincial</b></span><span><small>MONEDA</small><b>S/ Soles</b></span></div>
        </div>

        <div className="tabbar">
          <div className="tabs"><button className="tab active"><Table2 size={15}/> Presupuesto <X size={13}/></button><button className="tab" onClick={() => choose('Hoja de metrados')}><FileSpreadsheet size={15}/> Hoja de metrados</button><button className="tab" onClick={() => choose('Análisis de costos unitarios')}><Calculator size={15}/> ACU</button></div>
          <div className="tab-tools"><span>Última modificación: datos de demostración</span><button className="icon-button"><Settings2 size={16}/></button></div>
        </div>

        <div className="content-area">
          {notice && <div className="notice"><span>{notice}</span><button onClick={() => setNotice('')}><X size={14}/></button></div>}
          <div className="page-heading"><div><div className="eyebrow">FORMULACIÓN · PRESUPUESTO</div><h1>{active}</h1><p>Estructura jerárquica de partidas, metrados y costos del proyecto.</p></div><div className="heading-actions"><button className="btn secondary"><FileSpreadsheet size={15}/> Exportar</button><button className="btn primary" onClick={() => setNotice('La creación de partidas se habilitará en la siguiente iteración.')}><Plus size={16}/> Nueva partida</button></div></div>

          <div className="summary-grid">
            <div className="summary-card"><div className="summary-icon blue"><Wallet size={18}/></div><div><small>Presupuesto total</small><strong>S/ {total}</strong><em>Incluye costos directos</em></div></div>
            <div className="summary-card"><div className="summary-icon violet"><Layers3 size={18}/></div><div><small>Partidas registradas</small><strong>06</strong><em>En 4 grupos de trabajo</em></div></div>
            <div className="summary-card"><div className="summary-icon amber"><Calculator size={18}/></div><div><small>Tipo de presupuesto</small><strong>Venta</strong><em>Versión de trabajo 01</em></div></div>
            <div className="summary-card"><div className="summary-icon green"><Clock3 size={18}/></div><div><small>Plazo referencial</small><strong>120 días</strong><em>Calendario por definir</em></div></div>
          </div>

          <section className="data-panel">
            <div className="panel-toolbar">
              <div className="panel-title"><button className="tree-toggle" onClick={() => setTreeOpen(!treeOpen)}>{treeOpen ? <ChevronDown size={16}/> : <ChevronRight size={16}/>}</button><div><strong>Presupuesto general</strong><small>Árbol de títulos, subtítulos y partidas</small></div></div>
              <div className="toolbar-actions"><span className="view-label">VISTA DE ESTRUCTURA</span><button className="btn compact secondary"><Search size={14}/> Buscar</button><button className="btn compact secondary"><MoreHorizontal size={15}/></button></div>
            </div>
            {treeOpen && <div className="table-wrap">
              <table className="budget-table"><thead><tr><th style={{width:112}}>CÓDIGO</th><th>DESCRIPCIÓN</th><th style={{width:74}}>UNIDAD</th><th className="numeric" style={{width:105}}>METRADO</th><th className="numeric" style={{width:112}}>P. UNITARIO</th><th className="numeric" style={{width:125}}>PARCIAL (S/)</th><th style={{width:42}}></th></tr></thead>
                <tbody>{filteredRows.map(row => <tr key={row.code} className={`${row.kind === 'group' ? 'group-row' : 'item-row'} ${selected === row.code ? 'selected-row' : ''}`} onClick={() => row.kind === 'item' && setSelected(row.code)}>
                  <td className="code-cell">{row.code}</td><td><div className="description-cell" style={{paddingLeft:row.level * 21}}>{row.kind === 'group' ? <Folder size={14}/> : <span className="item-dot"/>}<span>{row.description}</span></div></td><td>{row.unit || '—'}</td><td className="numeric">{row.qty || '—'}</td><td className="numeric">{row.price || '—'}</td><td className="numeric amount">{row.total || '—'}</td><td><button className="row-more"><MoreHorizontal size={15}/></button></td>
                </tr>)}</tbody>
              </table>
              {filteredRows.length === 0 && <div className="empty-state">No se encontraron partidas con ese criterio.</div>}
            </div>}
            <div className="table-summary"><span><b>{initialRows.filter(r => r.kind === 'item').length} partidas</b> · {initialRows.filter(r => r.kind === 'group').length} títulos y subtítulos</span><strong>COSTO DIRECTO <b>S/ {total}</b></strong></div>
          </section>

          {showDetails && <section className="detail-panel">
            <div className="detail-heading"><div><span className="detail-kicker">ANÁLISIS DE COSTOS UNITARIOS</span><strong>{selectedRow?.code} · {selectedRow?.description}</strong></div><button className="icon-button" onClick={() => setShowDetails(false)}><X size={16}/></button></div>
            <div className="detail-subhead"><span>RECURSOS QUE COMPONEN LA PARTIDA</span><span>Rendimiento referencial: 300.00 m²/día</span></div>
            <div className="table-wrap"><table className="resource-table"><thead><tr><th>CÓDIGO</th><th>DESCRIPCIÓN DEL RECURSO</th><th>UNIDAD</th><th className="numeric">CANTIDAD</th><th className="numeric">PRECIO (S/)</th><th className="numeric">PARCIAL (S/)</th></tr></thead><tbody>{resources.map(r => <tr key={r.code}><td className="code-cell">{r.code}</td><td>{r.name}</td><td>{r.unit}</td><td className="numeric">{r.quantity}</td><td className="numeric">{r.price}</td><td className="numeric amount">{r.total}</td></tr>)}</tbody></table></div>
            <div className="acu-footer"><span>Los valores mostrados son ilustrativos y editables en una siguiente versión.</span><strong>COSTO UNITARIO <b>S/ 4.85</b></strong></div>
          </section>}
          {!showDetails && <button className="show-details" onClick={() => setShowDetails(true)}>Mostrar análisis de costos unitarios <ChevronDown size={14}/></button>}
          <footer className="work-footer"><span>GME COSTOS Y PRESUPUESTOS <b>·</b> Prototipo inicial 0.1.0</span><span>Datos locales · Sin conexión a base de datos</span></footer>
        </div>
      </main>
    </div>
  </div>;
}

export default App;