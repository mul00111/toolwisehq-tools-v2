import { useMemo, useState } from 'react';
import { tools, type Tool } from './tools';
import './style.css';

const categories = ['All', ...Array.from(new Set(tools.map(t => t.category)))];
function ToolWorkspace({tool, close}: {tool: Tool; close: () => void}) {
  const [value, setValue] = useState('');
  const [result, setResult] = useState('');
  const [fileName, setFileName] = useState('');
  const run = () => {
    try {
      switch (tool.name) {
        case 'Word Counter': {
          const words = value.trim() ? value.trim().split(/\s+/).length : 0;
          setResult(`${words} words · ${value.length} characters · ${value.trim() ? Math.ceil(words/200) : 0} min read`); break;
        }
        case 'JSON Formatter': case 'JSON Validator':
          setResult(JSON.stringify(JSON.parse(value), null, 2)); break;
        case 'Base64 Encoder': setResult(btoa(unescape(encodeURIComponent(value)))); break;
        case 'Base64 Decoder': setResult(decodeURIComponent(escape(atob(value)))); break;
        case 'URL Encoder': setResult(encodeURIComponent(value)); break;
        case 'CSS Minifier': setResult(value.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s+/g,' ').replace(/\s*([{}:;,])\s*/g,'$1').trim()); break;
        case 'SERP Snippet Preview': setResult(value.slice(0, 160)); break;
        case 'Text to Speech': {
          if (!('speechSynthesis' in window)) { setResult('Text-to-speech is not supported in this browser.'); break; }
          speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(value)); setResult('Speaking…'); break;
        }
        case 'Audio Speed Changer': setResult('Use your browser or media player playback speed controls for this tool.'); break;
        case 'Color Palette Generator': {
          const colors = Array.from({length:5}, () => '#'+Math.floor(Math.random()*16777215).toString(16).padStart(6,'0'));
          setResult(colors.join('  ·  ')); break;
        }
        default: setResult('This tool is listed in the directory but its processing module is not implemented in this starter build.');
      }
    } catch { setResult('Invalid input. Please check the content and try again.'); }
  };
  return <div className="modal-backdrop" role="presentation" onClick={close}><section className="workspace" role="dialog" aria-modal="true" aria-label={tool.name} onClick={e=>e.stopPropagation()}>
    <div className="modal-head"><div><span className="eyebrow">{tool.category}</span><h2>{tool.name}</h2></div><button className="icon-btn" onClick={close} aria-label="Close">×</button></div>
    <p>{tool.description}</p>
    {tool.status === 'API required' && <div className="notice">This feature needs a securely configured provider/API before it can be enabled.</div>}
    {tool.status === 'Planned' && <div className="notice">This tool is in the 100-tool roadmap and is not enabled yet.</div>}
    <label htmlFor="tool-input">Input</label>
    <textarea id="tool-input" value={value} onChange={e=>setValue(e.target.value)} placeholder="Enter or paste your text here…" rows={7}/>
    <div className="actions"><button className="primary" onClick={run} disabled={!value.trim()}>Run tool</button><button className="secondary" onClick={()=>{setValue('');setResult('')}}>Clear</button></div>
    {result && <><label>Result</label><pre className="result">{result}</pre><button className="secondary" onClick={()=>navigator.clipboard?.writeText(result)}>Copy result</button></>}
    <p className="privacy-note">Your text is processed in this browser for the enabled local tools. Do not enter sensitive information into third-party AI services.</p>
  </section></div>;
}
export default function App() {
  const [query,setQuery] = useState('');
  const [category,setCategory] = useState('All');
  const [selected,setSelected] = useState<Tool|null>(null);
  const filtered = useMemo(()=>tools.filter(t=>(category==='All'||t.category===category) && (t.name+' '+t.description+' '+t.category).toLowerCase().includes(query.toLowerCase())),[query,category]);
  const ready = tools.filter(t=>t.status==='Ready').length;
  return <main>
    <header className="topbar"><a className="brand" href="#"><span className="brand-mark">T</span>ToolWise<span>HQ</span></a><nav><a href="#tools">Explore tools</a><a href="#about">About</a><a href="https://www.toolwisehq.com/p/contact-us.html">Contact</a></nav></header>
    <section className="hero"><span className="eyebrow">YOUR EVERYDAY DIGITAL TOOLKIT</span><h1>Useful tools. <em>Less effort.</em></h1><p>Free online tools for documents, images, writing, video, audio, SEO and everyday work.</p>
      <div className="search-wrap"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search 100 tools…" aria-label="Search tools"/></div>
      <div className="hero-stats"><span><b>100</b> tools in directory</span><span><b>{ready}</b> local tools marked ready</span><span><b>10</b> categories</span></div>
    </section>
    <section id="tools" className="catalog"><div className="section-head"><div><span className="eyebrow">TOOL DIRECTORY</span><h2>Find the right tool</h2></div><span className="count">{filtered.length} results</span></div>
      <div className="chips">{categories.map(c=><button key={c} className={category===c?'chip active':'chip'} onClick={()=>setCategory(c)}>{c}</button>)}</div>
      <div className="tool-grid">{filtered.map(t=><button className="tool-card" key={t.id} onClick={()=>setSelected(t)}><span className="tool-icon">{t.category==='PDF'?'▤':t.category==='Image'?'▧':t.category==='Audio'?'♫':t.category==='Video'?'▶':t.category==='Developer'?'⌘':t.category==='Education'?'✎':t.category==='Business'?'▦':t.category==='SEO'?'⌕':t.category==='AI Design'?'✧':'Aa'}</span><span className="tool-title">{t.name}</span><span className="tool-desc">{t.description}</span><span className={'status '+(t.status==='Ready'?'ready':t.status==='API required'?'api':'planned')}>{t.status}</span></button>)}</div>
      {filtered.length===0&&<div className="empty">No tools found. Try another search.</div>}
    </section>
    <section id="about" className="about"><span className="eyebrow">BUILT FOR EVERYDAY WORK</span><h2>Simple, useful and transparent.</h2><p>ToolWiseHQ brings practical browser-based utilities together in one place. Tools marked “Ready” are enabled in this starter release. Other listings are roadmap entries and will be activated only after implementation and testing.</p></section>
    <footer><a className="brand" href="#">ToolWise<span>HQ</span></a><div><a href="https://www.toolwisehq.com/p/privacy-policy.html">Privacy</a><a href="https://www.toolwisehq.com/p/terms-conditions.html">Terms</a><a href="https://www.toolwisehq.com/p/contact-us.html">Contact</a></div><small>© {new Date().getFullYear()} ToolWiseHQ. Tool availability may vary by browser and device.</small></footer>
    {selected&&<ToolWorkspace tool={selected} close={()=>setSelected(null)}/>}
  </main>;
}
