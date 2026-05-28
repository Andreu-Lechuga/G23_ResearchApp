// FilesView — VS-Code-style file explorer for the Library section
// Lives inside the Library page; toggled via the Library/Files switch.

const FILE_CONTENTS = {
  'lumen-md-diamond': {
    label: 'LUMEN.md',
    icon: 'md',
    lines: [
      ['head',    '# LUMEN.md — Diamond OA Framing Paper'],
      ['blank',   ''],
      ['section', '## STATUS'],
      ['val',     '- Stage: Draft'],
      ['val',     '- Created: 2026-04-03'],
      ['val',     '- Updated: 2026-05-18'],
      ['blank',   ''],
      ['section', '## LINES OF INVESTIGATION'],
      ['val',     '- Political economy of open access'],
      ['val',     '- Sustainability of Diamond OA funding models'],
      ['blank',   ''],
      ['section', '## HYPOTHESES'],
      ['tag',     '- H1: Diamond OA models are financially sustainable'],
      ['active',  '  status: active'],
      ['tag',     '- H2: APCs perpetuate Global South exclusion'],
      ['active',  '  status: active'],
      ['blank',   ''],
      ['section', '## ACTIVE SOURCES'],
      ['ref',     '- Larivière et al. 2015   — relevance: high'],
      ['ref',     '- Plan S (cOAlition S)    — relevance: high'],
      ['ref',     '- Chen et al. 2025        — relevance: medium'],
      ['blank',   ''],
      ['section', '## PAPER INDEX'],
      ['val',     '- Introduction:   complete'],
      ['val',     '- Methodology:    in progress'],
      ['val',     '- Results:        pending'],
      ['val',     '- Discussion:     pending'],
      ['blank',   ''],
      ['section', '## ALERTS'],
      ['comment', '- 3 semantically related papers not yet linked'],
      ['comment', '- Results section lacks supporting sources'],
    ],
  },
  'sources-md': {
    label: 'SOURCES.md',
    icon: 'md',
    lines: [
      ['head',    '# SOURCES.md — Diamond OA Framing Paper'],
      ['blank',   ''],
      ['section', '## Larivière, V. et al. (2015)'],
      ['val',     'Title:   The oligopoly of academic publishers...'],
      ['val',     'DOI:     10.1371/journal.pone.0127502'],
      ['val',     'License: CC BY 4.0'],
      ['blank',   ''],
      ['comment', '> Core claim: 5 publishers control >50% of all'],
      ['comment', '  peer-reviewed scholarly output.'],
      ['blank',   ''],
      ['section', '## cOAlition S (2021)'],
      ['val',     'Title:   Plan S — Making full and immediate OA a reality'],
      ['val',     'URL:     coalition-s.org'],
      ['val',     'License: CC BY 4.0'],
      ['blank',   ''],
      ['comment', '> Defines the 10 principles of Plan S.'],
      ['comment', '  Relevant to the international policy section.'],
      ['blank',   ''],
      ['section', '## Chen, L. et al. (2025)'],
      ['val',     'Title:   Economic sustainability of Diamond OA journals'],
      ['val',     'arXiv:   2503.04821'],
      ['val',     'License: CC BY'],
      ['blank',   ''],
      ['comment', '> Proposes a consortium funding model.'],
      ['comment', '  Directly validates H1.'],
    ],
  },
  'paper-tex': {
    label: 'paper.tex',
    icon: 'tex',
    lines: [
      ['comment', '% Diamond OA Framing — paper.tex'],
      ['comment', '% M. Vargas · 2026 · Lumen Research Assistant'],
      ['blank',   ''],
      ['tag',     '\\documentclass[12pt]{article}'],
      ['tag',     '\\usepackage{hyperref, biblatex, csquotes}'],
      ['tag',     '\\addbibresource{references.bib}'],
      ['blank',   ''],
      ['head',    '\\title{Diamond Open Access as Structural Reform:\\\\'],
      ['head',    '  Evidence from Consortium Funding Models}'],
      ['val',     '\\author{M. Vargas \\and A. Lechuga}'],
      ['val',     '\\date{\\today}'],
      ['blank',   ''],
      ['tag',     '\\begin{document}'],
      ['tag',     '\\maketitle'],
      ['blank',   ''],
      ['section', '\\section{Introduction}'],
      ['blank',   ''],
      ['val',     'The academic publishing landscape has been dominated'],
      ['val',     'by five commercial publishers for over two decades'],
      ['val',     '\\cite{lariviere2015}. Their combined market share'],
      ['val',     'exceeds 50\\% of all peer-reviewed output globally,'],
      ['val',     'with operating margins of 30--40\\%...'],
      ['blank',   ''],
      ['section', '\\section{Methodology}'],
      ['comment', '% TODO: bibliometric analysis pipeline'],
      ['comment', '% See citation_graph_analysis.py in library'],
      ['blank',   ''],
      ['tag',     '\\printbibliography'],
      ['tag',     '\\end{document}'],
    ],
  },
  'notes-md': {
    label: 'diamond_oa_notes.md',
    icon: 'md',
    lines: [
      ['head',    '# Diamond OA — working notes'],
      ['blank',   ''],
      ['val',     'Diamond OA = no fee for author, no fee for reader.'],
      ['val',     'Funded by institutional consortia or scholarly societies.'],
      ['blank',   ''],
      ['section', '## Open questions'],
      ['comment', '- How does Diamond compete with prestige incentives?'],
      ['comment', '- LATAM has a mature Diamond ecosystem — replicable?'],
      ['comment', '- Can institutional libraries absorb the cost shift?'],
    ],
  },
};

// Lumen-themed token palette (matches project oklch system, not the upload's branded colors)
const TOKEN_COLORS = {
  head:    { color: 'oklch(0.18 0.02 80)', weight: 600 },
  section: { color: 'oklch(0.42 0.14 260)', weight: 600 },
  val:     { color: 'oklch(0.35 0.02 80)', weight: 400 },
  tag:     { color: 'oklch(0.45 0.12 320)', weight: 500 },
  active:  { color: 'oklch(0.45 0.12 170)', weight: 500 },
  ref:     { color: 'oklch(0.45 0.12 220)', weight: 500 },
  comment: { color: 'oklch(0.6 0.01 80)',  weight: 400, italic: true },
  blank:   { color: 'oklch(0.6 0.01 80)',  weight: 400 },
};

// File-tree shape: depth-first with explicit indent levels
const FILE_TREE = [
  { id: null,                key: 'ws',         label: 'LumenWorkspace', kind: 'folder-open', indent: 0 },
  { id: null,                key: 'lib',        label: 'library',        kind: 'folder-open', indent: 1 },
  { id: null,                key: 'papers',     label: 'papers/',        kind: 'folder',      indent: 2 },
  { id: 'lumen-md-diamond',  key: 'p1',         label: 'lariviere_2015.pdf', kind: 'pdf',     indent: 2 },
  { id: 'lumen-md-diamond',  key: 'p2',         label: 'plan_s_2021.pdf',    kind: 'pdf',     indent: 2 },
  { id: null,                key: 'web',        label: 'web/',           kind: 'folder',      indent: 2 },
  { id: 'sources-md',        key: 'w1',         label: 'arxiv_overview.html', kind: 'html',   indent: 2 },
  { id: null,                key: 'notes',      label: 'notes/',         kind: 'folder',      indent: 2 },
  { id: 'notes-md',          key: 'n1',         label: 'diamond_oa_notes.md', kind: 'md',     indent: 2 },

  { id: null,                key: 'papersDir',  label: 'papers',         kind: 'folder-open', indent: 1 },
  { id: null,                key: 'diamond',    label: 'diamond-oa-framing/', kind: 'folder-open', indent: 2 },
  { id: 'lumen-md-diamond',  key: 'd-lumen',    label: 'LUMEN.md',       kind: 'md',          indent: 3 },
  { id: 'sources-md',        key: 'd-sources',  label: 'SOURCES.md',     kind: 'md',          indent: 3 },
  { id: 'paper-tex',         key: 'd-tex',      label: 'paper.tex',      kind: 'tex',         indent: 3 },
  { id: null,                key: 'private',    label: 'PRIVATE/',       kind: 'lock',        indent: 3 },
  { id: null,                key: 'peer',       label: 'peer-review-ec/',kind: 'folder',      indent: 2 },
  { id: 'lumen-md-diamond',  key: 'pr-lumen',   label: 'LUMEN.md',       kind: 'md',          indent: 3 },
  { id: 'paper-tex',         key: 'pr-tex',     label: 'paper.tex',      kind: 'tex',         indent: 3 },
];

function TreeIcon({ kind }) {
  const sw = 1.5;
  const common = { width: 13, height: 13, viewBox: '0 0 16 16', fill: 'none', strokeWidth: sw, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (kind) {
    case 'folder-open':
      return <svg {...common} stroke="oklch(0.55 0.08 80)"><path d="M2 5a1 1 0 011-1h3l2 2h6a1 1 0 011 1v1H2V5z"/><path d="M2 7h13l-1.5 5a1 1 0 01-1 .8H3.5a1 1 0 01-1-.8L2 7z"/></svg>;
    case 'folder':
      return <svg {...common} stroke="oklch(0.55 0.08 80)"><path d="M2 5a1 1 0 011-1h3l2 2h6a1 1 0 011 1v6a1 1 0 01-1 1H3a1 1 0 01-1-1V5z"/></svg>;
    case 'md':
      return <svg {...common} stroke="oklch(0.45 0.12 260)"><path d="M3 3h10v10H3z"/><path d="M5 10V6l1.5 2L8 6v4M10.5 6v4M9 8.5l1.5 1.5L12 8.5"/></svg>;
    case 'tex':
      return <svg {...common} stroke="oklch(0.45 0.12 220)"><path d="M3 3h7l3 3v7a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z"/><path d="M10 3v3h3"/><path d="M5 9h4M7 9v3"/></svg>;
    case 'pdf':
      return <svg {...common} stroke="oklch(0.45 0.12 30)"><path d="M3 3h7l3 3v7a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z"/><path d="M10 3v3h3"/></svg>;
    case 'html':
      return <svg {...common} stroke="oklch(0.45 0.12 170)"><path d="M3 3h7l3 3v7a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z"/><path d="M10 3v3h3"/><path d="M5 10l-1-1 1-1M8 10l1-1-1-1"/></svg>;
    case 'lock':
      return <svg {...common} stroke="oklch(0.5 0.1 30)"><rect x="3" y="7" width="10" height="7" rx="1"/><path d="M5 7V5a3 3 0 016 0v2"/></svg>;
    default:
      return <svg {...common} stroke="oklch(0.55 0.01 80)"><path d="M3 3h7l3 3v7a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z"/></svg>;
  }
}

function FilesView() {
  const [openTabs, setOpenTabs] = React.useState(['lumen-md-diamond', 'sources-md', 'paper-tex']);
  const [activeTab, setActiveTab] = React.useState('lumen-md-diamond');
  const [activeTreeKey, setActiveTreeKey] = React.useState('d-lumen');

  const openFile = (treeNode) => {
    if (!treeNode.id) return;
    setActiveTreeKey(treeNode.key);
    setActiveTab(treeNode.id);
    setOpenTabs(t => t.includes(treeNode.id) ? t : [...t, treeNode.id]);
  };

  const closeTab = (id, e) => {
    e.stopPropagation();
    setOpenTabs(t => {
      const next = t.filter(x => x !== id);
      if (activeTab === id) setActiveTab(next[next.length - 1] || '');
      return next;
    });
  };

  const file = FILE_CONTENTS[activeTab];

  return (
    <div style={fv.root}>
      {/* === LEFT: EXPLORER === */}
      <aside style={fv.tree}>
        <div style={fv.treeHeader}>
          <span>Explorer</span>
          <div style={fv.treeActions}>
            <button style={fv.treeAction} title="New file">
              <svg width={12} height={12} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 2H4a1 1 0 00-1 1v10a1 1 0 001 1h8a1 1 0 001-1V6"/><path d="M9 2v4h4M11 11h-3M9.5 9.5v3"/></svg>
            </button>
            <button style={fv.treeAction} title="New folder">
              <svg width={12} height={12} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 5a1 1 0 011-1h3l2 2h6a1 1 0 011 1v6a1 1 0 01-1 1H3a1 1 0 01-1-1V5z"/><path d="M10.5 8.5v3M9 10h3"/></svg>
            </button>
            <button style={fv.treeAction} title="Refresh">
              <svg width={12} height={12} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 8a6 6 0 0110-4.5"/><path d="M12 2v3h-3"/><path d="M14 8a6 6 0 01-10 4.5"/><path d="M4 14v-3h3"/></svg>
            </button>
          </div>
        </div>

        <div style={fv.treeBody}>
          {FILE_TREE.map(node => {
            const active = node.key === activeTreeKey && node.id;
            const clickable = !!node.id;
            return (
              <div
                key={node.key}
                onClick={() => clickable && openFile(node)}
                style={{
                  ...fv.treeItem,
                  paddingLeft: 10 + node.indent * 12,
                  background: active ? 'oklch(0.96 0.02 260)' : 'transparent',
                  color: active ? 'oklch(0.18 0.015 80)' : (clickable ? 'oklch(0.35 0.01 80)' : 'oklch(0.45 0.01 80)'),
                  cursor: clickable ? 'pointer' : 'default',
                  fontWeight: node.kind.startsWith('folder') ? 500 : 400,
                }}
              >
                <span style={fv.treeItemIcon}><TreeIcon kind={node.kind} /></span>
                <span style={fv.treeItemLabel}>{node.label}</span>
              </div>
            );
          })}
        </div>
      </aside>

      {/* === RIGHT: TABS + CONTENT === */}
      <section style={fv.editor}>
        <div style={fv.tabsBar}>
          {openTabs.map(id => {
            const f = FILE_CONTENTS[id];
            if (!f) return null;
            const isActive = id === activeTab;
            return (
              <div
                key={id}
                onClick={() => setActiveTab(id)}
                style={{ ...fv.tab, ...(isActive ? fv.tabActive : {}) }}
              >
                <span style={fv.tabIcon}><TreeIcon kind={f.icon} /></span>
                <span>{f.label}</span>
                <button onClick={(e) => closeTab(id, e)} style={fv.tabClose}>×</button>
              </div>
            );
          })}
          <button style={fv.tabAdd} title="Open file">
            <svg width={12} height={12} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M8 3v10M3 8h10"/></svg>
          </button>
        </div>

        <div style={fv.editorBody}>
          {file ? (
            <pre style={fv.code}>
              {file.lines.map((ln, i) => {
                const [tok, text] = ln;
                const c = TOKEN_COLORS[tok] || TOKEN_COLORS.val;
                return (
                  <div key={i} style={fv.codeLine}>
                    <span style={fv.lineNum}>{i + 1}</span>
                    <span style={{
                      color: c.color,
                      fontWeight: c.weight,
                      fontStyle: c.italic ? 'italic' : 'normal',
                      whiteSpace: 'pre',
                    }}>{text || ' '}</span>
                  </div>
                );
              })}
            </pre>
          ) : (
            <div style={fv.empty}>Select a file from the explorer</div>
          )}
        </div>

        {/* mini status bar under the editor */}
        <div style={fv.editorStatus}>
          <span>{file ? file.label : '—'}</span>
          <span style={fv.statusDot}>·</span>
          <span>{file ? `${file.lines.length} lines` : ''}</span>
          <span style={{ marginLeft: 'auto' }}>UTF-8</span>
          <span style={fv.statusDot}>·</span>
          <span>LF</span>
          <span style={fv.statusDot}>·</span>
          <span>{file?.icon === 'tex' ? 'LaTeX' : file?.icon === 'md' ? 'Markdown' : 'Plain text'}</span>
        </div>
      </section>
    </div>
  );
}

const fv = {
  root: { display: 'flex', flex: 1, minHeight: 0, overflow: 'hidden', background: '#fff' },
  tree: {
    width: 240,
    flexShrink: 0,
    borderRight: '1px solid oklch(0.92 0.008 80)',
    background: 'oklch(0.975 0.005 80)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  treeHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 14px 10px',
    fontSize: 10.5,
    fontWeight: 700,
    color: 'oklch(0.5 0.01 80)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    fontFamily: 'var(--font-ui)',
    borderBottom: '1px solid oklch(0.93 0.008 80)',
  },
  treeActions: { display: 'flex', gap: 2 },
  treeAction: {
    width: 22,
    height: 22,
    border: 'none',
    background: 'none',
    color: 'oklch(0.55 0.01 80)',
    borderRadius: 4,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  treeBody: { flex: 1, overflowY: 'auto', padding: '6px 0' },
  treeItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    paddingTop: 4,
    paddingBottom: 4,
    paddingRight: 10,
    fontSize: 12.5,
    fontFamily: 'var(--font-mono)',
    transition: 'background 0.08s',
  },
  treeItemIcon: { display: 'inline-flex', flexShrink: 0 },
  treeItemLabel: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },

  editor: { flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' },
  tabsBar: {
    display: 'flex',
    alignItems: 'stretch',
    background: 'oklch(0.97 0.006 80)',
    borderBottom: '1px solid oklch(0.92 0.008 80)',
    minHeight: 34,
    overflowX: 'auto',
    flexShrink: 0,
  },
  tab: {
    display: 'flex',
    alignItems: 'center',
    gap: 7,
    padding: '0 12px',
    height: 34,
    borderRight: '1px solid oklch(0.93 0.008 80)',
    fontSize: 12,
    color: 'oklch(0.5 0.01 80)',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    fontFamily: 'var(--font-ui)',
    background: 'oklch(0.97 0.006 80)',
    flexShrink: 0,
  },
  tabActive: {
    background: '#fff',
    color: 'oklch(0.13 0.015 80)',
    borderBottom: '2px solid oklch(0.42 0.14 260)',
    marginBottom: -1,
  },
  tabIcon: { display: 'inline-flex' },
  tabClose: {
    width: 16, height: 16,
    border: 'none', background: 'none',
    color: 'oklch(0.55 0.01 80)',
    borderRadius: 3,
    fontSize: 13,
    cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    marginLeft: 2,
  },
  tabAdd: {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    border: 'none', background: 'none',
    color: 'oklch(0.55 0.01 80)',
    padding: '0 12px',
    cursor: 'pointer',
  },

  editorBody: { flex: 1, overflow: 'auto', background: '#fff', padding: '18px 0' },
  code: {
    margin: 0,
    fontFamily: 'var(--font-mono)',
    fontSize: 12.5,
    lineHeight: 1.85,
  },
  codeLine: { display: 'flex', gap: 0, paddingLeft: 4, paddingRight: 28 },
  lineNum: {
    display: 'inline-block',
    width: 42,
    textAlign: 'right',
    paddingRight: 18,
    color: 'oklch(0.72 0.01 80)',
    userSelect: 'none',
    flexShrink: 0,
    fontFamily: 'var(--font-mono)',
    fontSize: 11.5,
  },
  empty: { padding: 40, color: 'oklch(0.6 0.01 80)', fontFamily: 'var(--font-ui)' },

  editorStatus: {
    height: 26,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '0 14px',
    background: 'oklch(0.42 0.14 260)',
    color: 'oklch(0.99 0.005 260 / 0.85)',
    fontSize: 11,
    fontFamily: 'var(--font-mono)',
    flexShrink: 0,
  },
  statusDot: { opacity: 0.5 },
};

Object.assign(window, { FilesView });
