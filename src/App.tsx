import { useMemo, useState } from 'react'
import { ArrowUpRight, BookOpen, CalendarDays, CheckCircle2, ChevronRight, CircleAlert, FileText, MapPin, Menu, Search, ShieldCheck, X } from 'lucide-react'
import { cases, sourceCount, waves, type Case } from './data'

const prettyDate = (date:string) => new Intl.DateTimeFormat('en-KE',{day:'numeric',month:'long',year:'numeric'}).format(new Date(date+'T12:00:00'))
const initials = (name:string) => name.split(/[\s(]/).filter(Boolean).slice(0,2).map(n=>n[0]).join('')

function EvidenceBadge({status}:{status:Case['status']}) {
  const confirmed=status==='Confirmed death'
  return <span className={`badge ${confirmed?'confirmed':status==='Disputed circumstances'?'disputed':'alleged'}`}>{confirmed?<CheckCircle2/>:<CircleAlert/>}{status}</span>
}

function App(){
  const [query,setQuery]=useState('')
  const [wave,setWave]=useState('All periods')
  const [selected,setSelected]=useState<Case|null>(null)
  const [menu,setMenu]=useState(false)
  const filtered=useMemo(()=>cases.filter(c=>(wave==='All periods'||c.wave===wave)&&`${c.name} ${c.place} ${c.county} ${c.summary}`.toLowerCase().includes(query.toLowerCase())),[query,wave])
  const waveOptions=['All periods',...new Set(cases.map(c=>c.wave))]
  return <div>
    <header>
      <a className="brand" href="#"><span className="mark">M</span><span>MEMORIUM<small>KENYA PUBLIC RECORD</small></span></a>
      <button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Open menu"><Menu/></button>
      <nav className={menu?'open':''}>
        <a href="#archive">Archive</a><a href="#timeline">Timeline</a><a href="#methodology">Methodology</a><a className="contribute" href="https://github.com/danieltiema159/memorium/issues/new" target="_blank">Submit evidence <ArrowUpRight/></a>
      </nav>
    </header>
    <main>
      <section className="hero">
        <div className="eyebrow"><span/> A PUBLIC RECORD · SEPTEMBER 2022—PRESENT</div>
        <h1>Every name matters.<br/><em>Every claim needs evidence.</em></h1>
        <p>Documenting deaths connected or alleged to be connected to political protest, state custody and civic action in Kenya—carefully sourced, clearly qualified, never forgotten.</p>
        <div className="hero-actions"><a className="primary" href="#archive">Explore the archive <ChevronRight/></a><a className="text-link" href="#methodology">How we verify cases</a></div>
        <div className="stats">
          <div><strong>{cases.length}</strong><span>Individually documented profiles</span></div>
          <div><strong>3</strong><span>Major protest waves</span></div>
          <div><strong>{sourceCount}</strong><span>Distinct cited records</span></div>
          <div><strong>Open</strong><span>Corrections process</span></div>
        </div>
        <p className="scope"><ShieldCheck/> This launch archive is not yet a complete enumeration. Aggregate counts come from monitoring bodies; profiles are added only after individual verification.</p>
      </section>

      <section id="archive" className="archive">
        <div className="section-heading"><div><span className="kicker">THE ARCHIVE</span><h2>Lives documented</h2></div><p>Search by name, place or circumstance. Select a record to inspect its evidence trail.</p></div>
        <div className="filters">
          <label className="search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search names, counties, circumstances…" /></label>
          <div className="selects"><CalendarDays/><select value={wave} onChange={e=>setWave(e.target.value)}>{waveOptions.map(w=><option key={w}>{w}</option>)}</select></div>
        </div>
        <div className="result-note">Showing {filtered.length} of {cases.length} individually documented records</div>
        <div className="case-grid">{filtered.map(c=><article className="case-card" key={c.id} onClick={()=>setSelected(c)}>
          <div className="portrait" aria-label={`Photograph unavailable for ${c.name}`}><span>{initials(c.name)}</span><small>PHOTO NOT YET VERIFIED</small></div>
          <div className="card-body"><EvidenceBadge status={c.status}/><h3>{c.name}</h3><div className="meta"><span><CalendarDays/>{prettyDate(c.date)}</span><span><MapPin/>{c.place}</span></div><p>{c.summary}</p><button>View evidence record <ChevronRight/></button></div>
        </article>)}</div>
        {filtered.length===0&&<div className="empty">No records match these filters.</div>}
      </section>

      <section id="timeline" className="timeline">
        <div className="section-heading light"><div><span className="kicker">CONTEXT</span><h2>Three waves of loss</h2></div><p>Aggregate figures are snapshots from monitoring bodies, not totals derived from the profiles above.</p></div>
        <div className="wave-list">{waves.map((w,i)=><article key={w.year}><div className="year">{w.year}</div><div className="line"><span>{i+1}</span></div><div><h3>{w.title}</h3><b>{w.count}</b><p>{w.detail}</p><a href={w.source} target="_blank">Read the source <ArrowUpRight/></a></div></article>)}</div>
      </section>

      <section id="methodology" className="method">
        <div><span className="kicker">OUR STANDARD</span><h2>Evidence before assertion.</h2><p>This archive distinguishes the fact of a death from claims about who caused it. Inclusion documents that a credible source connected a death to political events; it does not itself determine legal responsibility.</p></div>
        <div className="method-grid">
          <article><FileText/><h3>Source hierarchy</h3><p>Official records, court filings and inquests first; then rights monitors, direct witness evidence and reputable reporting.</p></article>
          <article><ShieldCheck/><h3>Claim labels</h3><p>Confirmed facts, allegations and disputed accounts are visually separated. Charges are never described as convictions.</p></article>
          <article><BookOpen/><h3>Living record</h3><p>Each entry shows its investigation status and cited record. Corrections and substantiated additions are welcomed publicly.</p></article>
        </div>
        <div className="notice"><CircleAlert/><div><strong>A note on completeness</strong><p>No single authoritative public list names every victim. This first release publishes only profiles with enough person-level evidence to cite responsibly. It will grow through documented submissions and review.</p></div></div>
      </section>
    </main>
    <footer><div className="brand inverse"><span className="mark">M</span><span>MEMORIUM<small>KENYA PUBLIC RECORD</small></span></div><p>For memory. For truth. For accountability.</p><span>Last reviewed 24 July 2026 · Open-source civic archive</span></footer>

    {selected&&<div className="modal-wrap" role="dialog" aria-modal="true" aria-label={`${selected.name} evidence record`} onClick={()=>setSelected(null)}>
      <article className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)} aria-label="Close"><X/></button>
        <div className="record-head"><div className="portrait small"><span>{initials(selected.name)}</span><small>PHOTO NOT YET VERIFIED</small></div><div><EvidenceBadge status={selected.status}/><h2>{selected.name}{selected.age&&<small> Age {selected.age}</small>}</h2><p><CalendarDays/>{prettyDate(selected.date)} <MapPin/>{selected.place}</p></div></div>
        <div className="record-grid"><section><h4>Confirmed record</h4>{selected.facts.map(f=><p key={f}>{f}</p>)}<h4>Allegation / disputed claim</h4><p className="claim">{selected.allegation||'No separate allegation recorded.'}</p></section>
        <aside><h4>Official position</h4><p>{selected.official}</p><h4>Investigation status</h4><p>{selected.investigation}</p></aside></div>
        <div className="sources"><h4>Evidence & sources</h4>{selected.sources.map(s=><a key={s.url} href={s.url} target="_blank"><span><small>{s.kind}</small><b>{s.label}</b><em>{s.publisher}</em></span><ArrowUpRight/></a>)}</div>
      </article>
    </div>}
  </div>
}
export default App
