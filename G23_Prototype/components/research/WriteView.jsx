// WriteView — Editor/Preview tabs + right panel with context, sources, chat

function LatexEditor({ tex }) {
  const lines = tex.split('\n');
  return (
    <div style={{
      display: 'flex', flex: 1, background: 'oklch(0.98 0.005 80)', overflow: 'auto',
      fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: '20px',
    }}>
      <div style={{
        padding: '14px 0', minWidth: 42, textAlign: 'right',
        color: 'oklch(0.7 0.01 80)', userSelect: 'none', flexShrink: 0,
        background: 'var(--bg)', borderRight: '1px solid var(--border)',
      }}>
        {lines.map((_, i) => (
          <div key={i} style={{ padding: '0 10px', height: 20 }}>{i + 1}</div>
        ))}
      </div>
      <pre style={{
        flex: 1, padding: '14px 18px', margin: 0,
        whiteSpace: 'pre', color: 'var(--text)',
      }}>
        {lines.map((line, li) => (
          <div key={li} style={{ height: 20 }}>
            {highlightLatex(line).map((tok, i) => {
              const style = {
                cmd: { color: 'var(--accent)' },
                env: { color: 'oklch(0.45 0.12 170)' },
                brace: { color: 'var(--muted)' },
                comment: { color: 'var(--muted)', fontStyle: 'italic' },
                text: { color: 'var(--text)' },
              }[tok.kind];
              return <span key={i} style={style}>{tok.text}</span>;
            })}
          </div>
        ))}
        <span style={{
          display: 'inline-block', width: 1.5, height: 16,
          background: 'var(--accent)', verticalAlign: 'middle',
          animation: 'blink 1s steps(2) infinite',
        }} />
      </pre>
    </div>
  );
}

function PdfPreview({ paper }) {
  return (
    <div style={{ flex: 1, overflow: 'auto', background: 'oklch(0.95 0.005 80)', padding: '40px 24px' }}>
      <div style={{
        maxWidth: 680, margin: '0 auto', background: 'var(--surface)',
        boxShadow: '0 1px 2px oklch(0 0 0 / 0.04), 0 8px 28px oklch(0 0 0 / 0.08)',
        padding: '64px 76px', fontFamily: "'Lora', Georgia, serif",
        color: 'var(--text)', lineHeight: 1.65,
      }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.3, marginBottom: 16 }}>
            Open Knowledge Infrastructure:<br />A Framework for Diamond Open Access
          </div>
          <div style={{ fontSize: 13, color: 'oklch(0.3 0.01 80)' }}>M. Vargas</div>
          <div style={{ fontSize: 12, color: 'var(--muted)', fontStyle: 'italic' }}>Pontificia Universidad Católica de Chile</div>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 6 }}>April 2026</div>
        </div>
        <div style={{ fontSize: 12, color: 'oklch(0.3 0.01 80)', textAlign: 'center', marginBottom: 28 }}>
          <div style={{ fontWeight: 600, fontSize: 11, marginBottom: 8, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Abstract</div>
          <div style={{ textAlign: 'justify', padding: '0 16px' }}>
            The academic publishing ecosystem is structurally dominated by five commercial entities controlling over 50% of peer-reviewed literature. This paper proposes a framework for Diamond Open Access infrastructure that eliminates Article Processing Charges while preserving quality signals through institutional consortia and verified contributor identity systems.
          </div>
        </div>
        <h2 style={{ fontSize: 15, fontWeight: 600, marginTop: 28, marginBottom: 8 }}>1  Introduction</h2>
        <p style={{ fontSize: 12.5, marginBottom: 12, textAlign: 'justify' }}>
          Academic publishing operates under a paradox: publicly-funded research is systematically privatized at the point of publication. The researcher produces content, submits to peer review—also unpaid—and transfers copyright permanently to commercial publishers <span style={{ color: 'var(--accent)' }}>(Larivière et al., 2015)</span>.
        </p>
        <p style={{ fontSize: 12.5, marginBottom: 12, textAlign: 'justify' }}>
          The emergence of open-access mandates <span style={{ color: 'var(--accent)' }}>(cOAlition S, 2021)</span> has not resolved this tension. Gold OA replaces reader-side paywalls with author-side Article Processing Charges (APCs), preserving publisher margins while shifting financial burden onto researchers and institutions.
        </p>
        <h2 style={{ fontSize: 15, fontWeight: 600, marginTop: 22, marginBottom: 8 }}>2  Background: The Publishing Oligopoly</h2>
        <h3 style={{ fontSize: 13, fontWeight: 600, marginTop: 14, marginBottom: 6 }}>2.1  Market Concentration</h3>
        <p style={{ fontSize: 12.5, marginBottom: 12, textAlign: 'justify' }}>
          Between 1973 and 2013, the share of papers published by the five largest commercial publishers grew from 20% to over 50% of all indexed scientific literature.
        </p>
      </div>
    </div>
  );
}

function ChatPanel({ paper }) {
  const [input, setInput] = React.useState('');
  const [activeChips, setActiveChips] = React.useState({ lariviere2015: true, 'plan-s-2021': true });
  const messages = [
    { role: 'context', text: 'LUMEN.md cargado · 4 fuentes activas · 3 alertas' },
    { role: 'user', text: 'Genera la introducción de §3 basándote en H1 y Plan S' },
    { role: 'assistant', text: 'Basado en H1 y el mandato de Plan S (2021), el §3 puede abrirse estableciendo que la viabilidad del modelo Diamond OA depende de un umbral de financiamiento consorcial (≥60%) que no requiere mandato regulatorio adicional…' },
  ];
  const toggleChip = (id) => setActiveChips(c => ({ ...c, [id]: !c[id] }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, padding: '0 12px 12px' }}>
      <div style={{
        flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column',
        gap: 8, padding: '4px 0', minHeight: 100,
      }}>
        {messages.map((m, i) => {
          if (m.role === 'context') return (
            <div key={i} style={{
              fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)',
              padding: '5px 9px', background: 'oklch(0.96 0.006 80)', borderRadius: 6,
              borderLeft: '2px solid oklch(0.6 0.13 60)',
            }}>{m.text}</div>
          );
          if (m.role === 'user') return (
            <div key={i} style={{
              alignSelf: 'flex-end', maxWidth: '88%',
              background: 'var(--accent)', color: '#fff', padding: '8px 12px',
              borderRadius: 10, fontSize: 12.5, lineHeight: 1.5,
              fontFamily: 'var(--font-ui)',
            }}>{m.text}</div>
          );
          return (
            <div key={i} style={{
              alignSelf: 'flex-start', maxWidth: '94%',
              background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)',
              padding: '9px 12px', borderRadius: 10, fontSize: 12.5, lineHeight: 1.55,
              fontFamily: 'var(--font-ui)',
            }}>{m.text}</div>
          );
        })}
      </div>

      {/* Source chips */}
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', padding: '8px 0' }}>
        {PAPER_DATA.activeSources.filter(s => s.accessible).map(s => {
          const active = activeChips[s.id];
          return (
            <button key={s.id} onClick={() => toggleChip(s.id)} style={{
              padding: '3px 9px', borderRadius: 12, fontSize: 11,
              border: active ? '1px solid var(--accent)' : '1px solid var(--border)',
              background: active ? 'var(--accent-light)' : 'var(--surface)',
              color: active ? 'var(--accent)' : 'var(--muted)', cursor: 'pointer',
              fontFamily: 'var(--font-ui)', fontWeight: active ? 600 : 500,
              display: 'inline-flex', alignItems: 'center', gap: 4,
            }}>
              {active && <span style={{ fontSize: 9 }}>✓</span>}
              {s.name.length > 22 ? s.name.slice(0, 22) + '…' : s.name}
            </button>
          );
        })}
      </div>

      <div style={{
        display: 'flex', gap: 6, alignItems: 'center',
        background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10,
        padding: '5px 5px 5px 12px',
      }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Draft a section, check sources..."
          style={{
            flex: 1, border: 'none', outline: 'none', fontSize: 12.5,
            color: 'var(--text)', fontFamily: 'var(--font-ui)',
            background: 'transparent',
          }}
        />
        <button style={{
          background: 'var(--accent)', color: '#fff', border: 'none',
          borderRadius: 7, padding: '6px 11px', fontSize: 11.5,
          fontWeight: 600, cursor: 'pointer',
          fontFamily: 'var(--font-ui)',
        }}>↑</button>
      </div>
    </div>
  );
}

function WriteView({ paper }) {
  const [centerTab, setCenterTab] = React.useState('Editor');
  const [rightOpen, setRightOpen] = React.useState(true);
  const [expandedFile, setExpandedFile] = React.useState(null);
  const [expandedSource, setExpandedSource] = React.useState(null);

  return (
    <div style={{ display: 'flex', flex: 1, minHeight: 0, overflow: 'hidden' }}>
      {/* Center panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, position: 'relative' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 0,
          borderBottom: '1px solid var(--border)', background: 'var(--bg)',
          padding: '0 0 0 12px', height: 38, flexShrink: 0,
        }}>
          {['Editor', 'Preview PDF'].map(t => (
            <button key={t} onClick={() => setCenterTab(t)} style={{
              padding: '8px 14px', fontSize: 12.5,
              border: 'none', background: 'transparent',
              color: centerTab === t ? 'var(--text)' : 'var(--muted)',
              borderBottom: centerTab === t ? '2px solid var(--accent)' : '2px solid transparent',
              cursor: 'pointer', fontFamily: 'var(--font-ui)',
              fontWeight: centerTab === t ? 600 : 500,
              marginBottom: -1,
            }}>{t}</button>
          ))}
          <div style={{ flex: 1 }} />
          <div style={{
            fontSize: 11, color: 'var(--muted)', padding: '0 14px',
            fontFamily: 'var(--font-mono)',
          }}>paper.tex</div>
        </div>
        <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
          {centerTab === 'Editor' ? <LatexEditor tex={paper.tex} /> : <PdfPreview paper={paper} />}
        </div>
      </div>

      {/* Collapse handle */}
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <button onClick={() => setRightOpen(o => !o)} style={{
          position: 'absolute', left: -10, top: 16, zIndex: 10,
          width: 18, height: 36, background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 6, cursor: 'pointer', fontSize: 11, color: 'var(--muted)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 1px 3px oklch(0 0 0 / 0.05)',
        }}>{rightOpen ? '›' : '‹'}</button>
      </div>

      {/* Right panel */}
      <div style={{
        width: rightOpen ? 320 : 0,
        minWidth: rightOpen ? 320 : 0,
        borderLeft: rightOpen ? '1px solid var(--border)' : 'none',
        background: 'var(--bg)', overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        transition: 'width 0.25s ease, min-width 0.25s ease',
      }}>
        <div style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
          {/* Section 1: Context Files */}
          <SectionTitle>Context Files</SectionTitle>
          <div style={{ padding: '0 12px 4px' }}>
            {PAPER_DATA.contextFiles.map(f => (
              <ContextFileItem key={f.name} file={f}
                expanded={expandedFile === f.name}
                onToggle={() => setExpandedFile(e => e === f.name ? null : f.name)}
              />
            ))}
          </div>

          <div style={{ height: 1, background: 'var(--border)', margin: '6px 16px' }} />

          {/* Section 2: Active Sources */}
          <SectionTitle hint="drag from library to add">Active Sources</SectionTitle>
          <div style={{ padding: '0 12px 4px' }}>
            {PAPER_DATA.activeSources.map(s => (
              <SourceRow key={s.id} source={s}
                expanded={expandedSource === s.id}
                onClick={() => setExpandedSource(e => e === s.id ? null : s.id)}
              />
            ))}
            <div style={{
              marginTop: 6, padding: '9px 10px',
              border: '1px dashed var(--border)', borderRadius: 8,
              fontSize: 11.5, color: 'var(--muted)', textAlign: 'center',
              fontFamily: 'var(--font-ui)',
            }}>+ Drop source from library</div>
          </div>

        </div>
        {/* Lumen Assistant — dedicated module */}
        <div style={{
          margin: '8px 10px 10px',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          boxShadow: '0 1px 2px oklch(0 0 0 / 0.03), 0 8px 24px oklch(0 0 0 / 0.05)',
          display: 'flex', flexDirection: 'column',
          minHeight: 360, maxHeight: 460, flexShrink: 0,
          overflow: 'hidden',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '10px 12px 8px',
            borderBottom: '1px solid var(--border)',
            background: 'linear-gradient(180deg, oklch(0.985 0.006 80) 0%, var(--surface) 100%)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{
                width: 7, height: 7, borderRadius: '50%',
                background: 'oklch(0.62 0.16 145)',
                boxShadow: '0 0 0 2px oklch(0.62 0.16 145 / 0.15)',
              }} />
              <span style={{
                fontSize: 11, fontWeight: 700, color: 'var(--text)',
                textTransform: 'uppercase', letterSpacing: '0.09em',
                fontFamily: 'var(--font-ui)',
              }}>Lumen Assistant</span>
            </div>
            <span style={{
              fontSize: 10, color: 'oklch(0.42 0.14 300)', background: 'oklch(0.95 0.04 300)',
              padding: '2px 7px', borderRadius: 4, fontWeight: 600,
              fontFamily: 'var(--font-mono)',
            }}>claude-haiku</span>
          </div>
          <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
            <ChatPanel paper={paper} />
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { WriteView, LatexEditor, PdfPreview, ChatPanel });
