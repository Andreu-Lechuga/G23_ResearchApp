// LibraryView — renovated layout with Library/Files toggle.
// Library view: left categories sidebar + content tabs + source list.
// Files view: see components/FilesView.jsx.
// Browse & Capture is preserved as a slide-out panel from the source list.

const SOURCES = [
  { id: 1, type: 'pdf', title: 'The oligopoly of academic publishers in the digital era', authors: 'Larivière, V., Haustein, S., Mongeon, P.', year: 2015, journal: 'PLOS ONE', tags: ['oligopoly', 'publishing', 'open-access'], license: 'CC BY', status: 'read', relevance: 'high', paper: 'paper-1' },
  { id: 2, type: 'pdf', title: 'Quantifying the advantage of looking forward', authors: 'Sinatra, R. et al.', year: 2016, journal: 'Science', tags: ['impact', 'citations', 'h-index'], license: 'restricted', status: 'reading', relevance: 'medium', paper: 'paper-1' },
  { id: 3, type: 'url', title: 'arXiv: Open access preprint server — Cornell University', authors: 'Cornell University Library', year: 2024, journal: 'arXiv.org', tags: ['repository', 'preprints', 'open-access'], license: 'OA', status: 'read', relevance: 'high', paper: null },
  { id: 4, type: 'note', title: 'Notes on Diamond OA models — peer review economics', authors: 'M. Vargas', year: 2026, journal: 'Personal note', tags: ['diamond-oa', 'peer-review'], license: 'own', status: 'read', relevance: 'high', paper: 'paper-2' },
  { id: 5, type: 'pdf', title: 'Plan S: Making full and immediate Open Access a reality', authors: 'cOAlition S', year: 2021, journal: 'cOAlition S', tags: ['open-access', 'policy', 'mandate'], license: 'CC BY', status: 'unread', relevance: 'medium', paper: null },
  { id: 6, type: 'pdf', title: 'Measuring the evolution of a scientific field from its literature', authors: 'Radicchi, F., Fortunato, S.', year: 2012, journal: 'J. Informetrics', tags: ['bibliometrics', 'citations', 'network'], license: 'restricted', status: 'unread', relevance: 'low', paper: 'paper-2' },
  { id: 7, type: 'code', title: 'citation_graph_analysis.py — network analysis script', authors: 'M. Vargas', year: 2026, journal: 'Local file', tags: ['python', 'network', 'analysis'], license: 'own', status: 'read', relevance: 'high', paper: 'paper-1' },
  { id: 8, type: 'url', title: 'Zenodo: Open repository for research data and software', authors: 'CERN', year: 2024, journal: 'zenodo.org', tags: ['repository', 'datasets', 'open-access'], license: 'OA', status: 'unread', relevance: 'medium', paper: null },
  { id: 9, type: 'pdf', title: 'Sci-Hub and the new wave of academic piracy', authors: 'Bohannon, J.', year: 2016, journal: 'Science', tags: ['sci-hub', 'access', 'legal'], license: 'restricted', status: 'read', relevance: 'high', paper: 'paper-2' },
  { id: 10, type: 'note', title: 'LUMEN platform — architecture notes & open questions', authors: 'M. Vargas', year: 2026, journal: 'Personal note', tags: ['lumen', 'architecture', 'pkm'], license: 'own', status: 'read', relevance: 'high', paper: null },
];

const BROWSER_PAGES = {
  'arxiv.org': {
    url: 'https://arxiv.org/search/?searchtype=all&query=diamond+open+access',
    title: 'arXiv Search — diamond open access',
    content: [
      { title: 'Economic sustainability of Diamond OA journals: a consortium model', authors: 'Chen, L. et al.', year: '2025', id: '2503.04821', license: 'CC BY' },
      { title: 'Decoupling prestige from publisher: citation network evidence', authors: 'Kim, S., Müller, H.', year: '2024', id: '2412.09341', license: 'CC BY' },
      { title: 'Consortium funding for open access: LATAM evidence', authors: 'Ramos, A. et al.', year: '2025', id: '2501.11203', license: 'CC BY' },
      { title: 'APC inequity and Global South researcher exclusion', authors: 'Silva, F., Torres, C.', year: '2024', id: '2408.07612', license: 'CC BY' },
    ]
  },
  'scholar.google.com': {
    url: 'https://scholar.google.com/scholar?q=diamond+open+access+peer+review',
    title: 'Google Scholar — diamond open access peer review',
    content: [
      { title: 'Diamond open access: principles and practice', authors: 'Bosman, J., Kramer, B.', year: '2021', id: null, license: 'unknown' },
      { title: 'The future of scholarly communication', authors: 'Tennant, J. et al.', year: '2019', id: null, license: 'CC BY' },
      { title: 'Plan S and the transformation of academic publishing', authors: 'Brainard, J.', year: '2021', id: null, license: 'restricted' },
    ]
  },
  'pubmed.ncbi.nlm.nih.gov': {
    url: 'https://pubmed.ncbi.nlm.nih.gov/?term=open+access+publishing+equity',
    title: 'PubMed — open access publishing equity',
    content: [
      { title: 'Open access publishing in biomedicine: equity and access', authors: 'Haak, L. et al.', year: '2023', id: 'PMC10234567', license: 'CC BY' },
      { title: 'Article processing charges and research inequity', authors: 'Okafor, B.', year: '2024', id: 'PMC11098234', license: 'CC BY' },
    ]
  },
};

const TYPE_ICON = {
  pdf: 'M3 2h7l4 4v9a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1zm7 0v4h4',
  url: 'M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71',
  note: 'M11 4H4a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-7M14.5 2.5a2.121 2.121 0 013 3L9 14l-4 1 1-4 7.5-7.5z',
  code: 'M8 3l-5 5 5 5M16 3l5 5-5 5',
  dataset: 'M3 3h10v2H3zM3 7h10v2H3zM3 11h10v2H3z',
};

const LICENSE_COLOR = {
  'CC BY':       { bg: 'oklch(0.93 0.07 160)', text: 'oklch(0.35 0.12 160)' },
  'OA':          { bg: 'oklch(0.93 0.06 260)', text: 'oklch(0.38 0.13 260)' },
  'restricted':  { bg: 'oklch(0.94 0.03 30)',  text: 'oklch(0.45 0.1 30)'  },
  'own':         { bg: 'oklch(0.94 0.03 80)',  text: 'oklch(0.45 0.08 80)' },
  'unknown':     { bg: 'oklch(0.93 0.01 80)',  text: 'oklch(0.55 0.01 80)' },
};

function SourceIcon({ type, size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={TYPE_ICON[type] || TYPE_ICON.pdf} />
    </svg>
  );
}

// Category icon used in the sidebar (DM Sans/lucide-flavored, project palette)
function CatIcon({ id }) {
  const c = { width: 13, height: 13, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (id) {
    case 'all':       return <svg {...c}><rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1"/><rect x="2" y="9" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/></svg>;
    case 'pdf':       return <svg {...c}><path d="M3 3h7l3 3v7a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z"/><path d="M10 3v3h3M5 9h6M5 11h4"/></svg>;
    case 'url':       return <svg {...c}><circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12"/></svg>;
    case 'note':      return <svg {...c}><path d="M3 2h8l3 3v9a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z"/><path d="M5 7h6M5 10h6M5 13h3"/></svg>;
    case 'code':      return <svg {...c}><path d="M6 4l-4 4 4 4M10 4l4 4-4 4"/></svg>;
    case 'dataset':   return <svg {...c}><ellipse cx="8" cy="4" rx="5" ry="2"/><path d="M3 4v8c0 1.1 2.24 2 5 2s5-.9 5-2V4"/><path d="M3 8c0 1.1 2.24 2 5 2s5-.9 5-2"/></svg>;
    case 'oa':        return <svg {...c}><rect x="3" y="7" width="10" height="7" rx="1"/><path d="M5 7V5a3 3 0 016 0"/></svg>;
    case 'licensed':  return <svg {...c}><rect x="3" y="7" width="10" height="7" rx="1"/><path d="M5 7V5a3 3 0 016 0v2"/></svg>;
    case 'private':   return <svg {...c}><rect x="3" y="7" width="10" height="7" rx="1"/><path d="M5 7V5a3 3 0 016 0v2"/><circle cx="8" cy="10.5" r="0.5" fill="currentColor"/></svg>;
    default:          return <svg {...c}><rect x="2" y="2" width="12" height="12" rx="2"/></svg>;
  }
}

function LibraryView({ onOpenPaper }) {
  // ---- view + search + filter state ----
  const [viewMode, setViewMode]   = React.useState('library');  // 'library' | 'files'
  const [search, setSearch]       = React.useState('');
  const [sideQuery, setSideQuery] = React.useState('');
  const [filter, setFilter]       = React.useState('all');
  const [showBrowser, setShowBrowser] = React.useState(false);
  const [browserUrl, setBrowserUrl] = React.useState('arxiv.org');
  const [browserInput, setBrowserInput] = React.useState('https://arxiv.org/search/?searchtype=all&query=diamond+open+access');
  const [captured, setCaptured] = React.useState(new Set());
  const [sources, setSources] = React.useState(SOURCES);
  const [captureFlash, setCaptureFlash] = React.useState(null);

  // ---- tab state for the new library content area ----
  const [openTabs, setOpenTabs] = React.useState([{ id: 'all-sources', label: 'All sources', kind: 'all' }]);
  const [activeTab, setActiveTab] = React.useState('all-sources');

  // ---- counts for sidebar badges ----
  const counts = React.useMemo(() => {
    const by = (t) => sources.filter(s => s.type === t).length;
    return {
      all: sources.length,
      pdf: by('pdf'),
      url: by('url'),
      note: by('note'),
      code: by('code'),
      dataset: by('dataset') + sources.filter(s => s.tags.some(x => x === 'data')).length,
      oa: sources.filter(s => s.license === 'CC BY' || s.license === 'OA').length,
      licensed: sources.filter(s => s.license === 'restricted').length,
    };
  }, [sources]);

  // ---- filtering ----
  const filtered = filter === 'private' ? [] : sources.filter(s => {
    let matchType = true;
    if (filter === 'pdf')      matchType = s.type === 'pdf';
    else if (filter === 'url') matchType = s.type === 'url';
    else if (filter === 'note')matchType = s.type === 'note';
    else if (filter === 'code')matchType = s.type === 'code';
    else if (filter === 'dataset') matchType = s.type === 'dataset';
    else if (filter === 'oa')      matchType = s.license === 'CC BY' || s.license === 'OA';
    else if (filter === 'licensed') matchType = s.license === 'restricted';

    const q = search.toLowerCase();
    const matchSearch = !q || s.title.toLowerCase().includes(q) || s.authors.toLowerCase().includes(q) || s.tags.some(t => t.includes(q));
    return matchType && matchSearch;
  });

  // ---- sidebar Papers shortcut list ----
  const recentPapers = [
    { id: 'paper-1', label: 'Diamond OA Framing' },
    { id: 'paper-2', label: 'Peer Review Economics' },
  ];

  // ---- handlers ----
  const setCategory = (id, label, kind = 'category') => {
    setFilter(id);
    // sync the All-sources tab label with filter
    setOpenTabs(tabs => tabs.map(t => t.id === 'all-sources' ? { ...t, label, kind } : t));
    setActiveTab('all-sources');
  };

  const openSourceInTab = (s) => {
    const id = `src-${s.id}`;
    setOpenTabs(t => t.find(x => x.id === id) ? t : [...t, { id, label: s.title.length > 28 ? s.title.slice(0, 26) + '…' : s.title, kind: 'source', sourceId: s.id, type: s.type }]);
    setActiveTab(id);
  };

  const openPaperInTab = (p) => {
    const id = `paper-${p.id}`;
    setOpenTabs(t => t.find(x => x.id === id) ? t : [...t, { id, label: p.label, kind: 'paper', paperId: p.id }]);
    setActiveTab(id);
  };

  const closeTab = (id, e) => {
    e?.stopPropagation();
    setOpenTabs(t => {
      const next = t.filter(x => x.id !== id);
      if (activeTab === id) setActiveTab(next.length ? next[next.length - 1].id : '');
      return next.length ? next : [{ id: 'all-sources', label: 'All sources', kind: 'all' }];
    });
  };

  const navigateTo = (domain) => {
    setBrowserUrl(domain);
    setBrowserInput(BROWSER_PAGES[domain]?.url || '');
  };

  const captureSource = (item) => {
    if (captured.has(item.title)) return;
    setCaptured(c => new Set([...c, item.title]));
    setCaptureFlash(item.title);
    const newSource = {
      id: sources.length + 1,
      type: 'pdf',
      title: item.title,
      authors: item.authors,
      year: parseInt(item.year),
      journal: item.id ? 'arXiv:' + item.id : 'Web capture',
      tags: ['open-access', 'captured'],
      license: item.license === 'CC BY' ? 'CC BY' : item.license === 'restricted' ? 'restricted' : 'OA',
      status: 'unread',
      relevance: 'medium',
      paper: null,
    };
    setSources(ss => [newSource, ...ss]);
    setTimeout(() => setCaptureFlash(null), 1800);
  };

  // ---- derived: what's the active tab showing? ----
  const activeTabObj = openTabs.find(t => t.id === activeTab);
  const activeSource = activeTabObj?.kind === 'source' ? sources.find(s => s.id === activeTabObj.sourceId) : null;
  const activePaper  = activeTabObj?.kind === 'paper' ? recentPapers.find(p => p.id === activeTabObj.paperId) : null;
  const currentPage  = BROWSER_PAGES[browserUrl] || BROWSER_PAGES['arxiv.org'];

  // ---- sidebar items ----
  const browseItems = [
    { id: 'all',     label: 'All sources', count: counts.all },
    { id: 'pdf',     label: 'Papers',      count: counts.pdf },
    { id: 'url',     label: 'Web',         count: counts.url },
    { id: 'note',    label: 'Notes',       count: counts.note },
    { id: 'code',    label: 'Code',        count: counts.code },
    { id: 'dataset', label: 'Datasets',    count: counts.dataset },
  ];
  const accessItems = [
    { id: 'oa',       label: 'Open Access', count: counts.oa,       pill: 'oa' },
    { id: 'licensed', label: 'Licensed',    count: counts.licensed, pill: 'licensed' },
    { id: 'private',  label: 'PRIVATE',     count: 2,               pill: 'private' },
  ];

  // ---- filter sidebar with sideQuery ----
  const sideMatch = (label) => !sideQuery || label.toLowerCase().includes(sideQuery.toLowerCase());

  // =========================================================================
  return (
    <div style={lb.root} data-screen-label="Library">
      {/* ====== TOP BAR ====== */}
      <header style={lb.topbar}>
        <div style={lb.topbarLeft}>
          <div>
            <div style={lb.breadcrumb}>~/Documents/LumenWorkspace · library</div>
            <h1 style={lb.title}>My Library</h1>
          </div>
        </div>

        <div style={lb.topbarRight}>
          {/* Library/Files view toggle */}
          <div style={lb.viewToggle} role="tablist">
            <button
              onClick={() => setViewMode('library')}
              style={{ ...lb.viewOpt, ...(viewMode === 'library' ? lb.viewOptActive : {}) }}
            >
              <svg width={12} height={12} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M2 4h12M2 8h12M2 12h12"/></svg>
              Library
            </button>
            <button
              onClick={() => setViewMode('files')}
              style={{ ...lb.viewOpt, ...(viewMode === 'files' ? lb.viewOptActive : {}) }}
            >
              <svg width={12} height={12} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 5a1 1 0 011-1h3l2 2h6a1 1 0 011 1v6a1 1 0 01-1 1H3a1 1 0 01-1-1V5z"/></svg>
              Files
            </button>
          </div>

          <button
            style={{ ...lb.browserToggle, ...(showBrowser ? lb.browserToggleActive : {}) }}
            onClick={() => { setShowBrowser(!showBrowser); setViewMode('library'); }}
          >
            <svg width={13} height={13} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="1" y="2" width="14" height="12" rx="2"/><path d="M1 5h14M5 2v3"/></svg>
            {showBrowser ? 'Hide Browser' : 'Browse & Capture'}
          </button>
          <button style={lb.addBtn}>+ Add Source</button>
        </div>
      </header>

      {/* ====== BODY ====== */}
      {viewMode === 'files' ? (
        <FilesView />
      ) : (
        <div style={lb.body}>
          {/* ===== LEFT SIDEBAR ===== */}
          <aside style={lb.sidebar}>
            <div style={lb.sideHeader}>My Library</div>
            <div style={lb.sideSearchWrap}>
              <svg width={12} height={12} viewBox="0 0 16 16" fill="none" stroke="oklch(0.6 0.01 80)" strokeWidth="1.5" strokeLinecap="round" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }}>
                <circle cx="7" cy="7" r="5"/><path d="M11 11l3 3"/>
              </svg>
              <input
                style={lb.sideSearch}
                value={sideQuery}
                onChange={e => setSideQuery(e.target.value)}
                placeholder="Search sources..."
              />
            </div>

            <div style={lb.sideSection}>
              <div style={lb.sideSectionLabel}>Browse</div>
              {browseItems.filter(it => sideMatch(it.label)).map(it => (
                <SideItem key={it.id}
                  active={filter === it.id}
                  onClick={() => setCategory(it.id, it.label, 'category')}
                  icon={<CatIcon id={it.id} />}
                  label={it.label}
                  badge={it.count}
                  badgeKind="neutral"
                />
              ))}
            </div>

            <div style={lb.sideSection}>
              <div style={lb.sideSectionLabel}>Access</div>
              {accessItems.filter(it => sideMatch(it.label)).map(it => (
                <SideItem key={it.id}
                  active={filter === it.id}
                  onClick={() => setCategory(it.id, it.label, 'access')}
                  icon={<CatIcon id={it.id} />}
                  label={it.label}
                  badge={it.count}
                  badgeKind={it.pill}
                />
              ))}
            </div>

            <div style={lb.sideSection}>
              <div style={lb.sideSectionLabel}>Papers</div>
              {recentPapers.filter(p => sideMatch(p.label)).map(p => (
                <SideItem key={p.id}
                  onClick={() => openPaperInTab(p)}
                  icon={
                    <svg width={13} height={13} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 3h7l3 3v7a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z"/><path d="M10 3v3h3M5 9h6M5 11h4"/>
                    </svg>
                  }
                  label={p.label}
                />
              ))}
            </div>
          </aside>

          {/* ===== CONTENT AREA ===== */}
          <section style={lb.content}>
            {/* Tabs bar */}
            <div style={lb.tabsBar}>
              {openTabs.map(t => (
                <div
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  style={{ ...lb.tab, ...(activeTab === t.id ? lb.tabActive : {}) }}
                >
                  <span style={lb.tabIcon}>
                    {t.kind === 'all'      && <CatIcon id="all" />}
                    {t.kind === 'category' && <CatIcon id={filter} />}
                    {t.kind === 'access'   && <CatIcon id={filter} />}
                    {t.kind === 'source'   && <SourceIcon type={t.type} size={12} />}
                    {t.kind === 'paper'    && <CatIcon id="pdf" />}
                  </span>
                  <span style={lb.tabLabel}>{t.label}</span>
                  {t.id !== 'all-sources' && (
                    <button onClick={(e) => closeTab(t.id, e)} style={lb.tabClose}>×</button>
                  )}
                </div>
              ))}
              <button style={lb.tabAdd} title="New tab">
                <svg width={12} height={12} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M8 3v10M3 8h10"/></svg>
              </button>

              <div style={{ flex: 1 }} />

              {/* Inline search lives in the tabs bar — matches the toolbar density */}
              <div style={lb.inlineSearchWrap}>
                <svg width={12} height={12} viewBox="0 0 16 16" fill="none" stroke="oklch(0.55 0.01 80)" strokeWidth="1.5" strokeLinecap="round" style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)' }}>
                  <circle cx="7" cy="7" r="5"/><path d="M11 11l3 3"/>
                </svg>
                <input
                  style={lb.inlineSearch}
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Filter in view…"
                />
              </div>
            </div>

            {/* ===== Active tab content ===== */}
            <div style={lb.tabBody}>
              {/* Source list */}
              {activeTabObj?.kind !== 'source' && activeTabObj?.kind !== 'paper' && filter !== 'private' && (
                <div style={{ ...lb.list, flex: showBrowser ? '0 0 380px' : 1 }}>
                  {captureFlash && (
                    <div style={lb.captureToast}>
                      <svg width={12} height={12} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 8l4 4 6-7"/></svg>
                      Captured to library
                    </div>
                  )}
                  <div style={lb.listInfoBar}>
                    {filtered.length} {filtered.length === 1 ? 'source' : 'sources'} · sorted by recency
                  </div>
                  {filtered.map(source => (
                    <div key={source.id}
                      onClick={() => openSourceInTab(source)}
                      style={lb.sourceRow}
                    >
                      <div style={{ ...lb.typeIcon, color: source.type === 'code' ? 'oklch(0.5 0.1 170)' : source.type === 'note' ? 'oklch(0.5 0.08 80)' : 'oklch(0.5 0.1 260)' }}>
                        <SourceIcon type={source.type} />
                      </div>
                      <div style={lb.sourceInfo}>
                        <div style={lb.sourceTitle}>{source.title}</div>
                        <div style={lb.sourceMeta}>{source.authors} · {source.year} · {source.journal}</div>
                        <div style={lb.sourceTags}>
                          {source.tags.slice(0, 3).map(t => <span key={t} style={lb.tag}>{t}</span>)}
                          {source.license !== 'own' && (
                            <span style={{ ...lb.licenseTag, background: LICENSE_COLOR[source.license]?.bg, color: LICENSE_COLOR[source.license]?.text }}>
                              {source.license}
                            </span>
                          )}
                        </div>
                      </div>
                      <div style={lb.sourceRight}>
                        <div style={{ ...lb.statusDot, background: source.status === 'read' ? 'oklch(0.55 0.12 170)' : source.status === 'reading' ? 'oklch(0.65 0.12 80)' : 'oklch(0.84 0.02 80)' }} title={source.status} />
                      </div>
                    </div>
                  ))}
                  {filtered.length === 0 && (
                    <div style={lb.emptyList}>No sources match this filter.</div>
                  )}
                </div>
              )}

              {/* PRIVATE access pane (unchanged content, integrated into tab body) */}
              {activeTabObj?.kind !== 'source' && activeTabObj?.kind !== 'paper' && filter === 'private' && (
                <div style={lb.privateRoot}>
                  <div style={lb.privateBanner}>
                    <div style={lb.privateBannerIcon}>
                      <svg width={18} height={18} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7" width="10" height="7" rx="1"/><path d="M5 7V5a3 3 0 016 0v2"/></svg>
                    </div>
                    <div>
                      <div style={lb.privateBannerTitle}>PRIVATE — Encrypted local storage</div>
                      <div style={lb.privateBannerSub}>Quotes and annotations from paywalled sources. Never redistributed. Stored encrypted on your machine only.</div>
                    </div>
                  </div>
                  <div style={lb.privateLegal}>
                    <svg width={13} height={13} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="8" cy="8" r="6"/><path d="M8 7v4M8 5v.5"/></svg>
                    <span><strong>What is allowed:</strong> Short quotes (≤400 words per source) and your own annotations, paraphrases, and synthesis notes. The full PDF never enters the system.</span>
                  </div>
                  <div style={lb.privateItems}>
                    {[
                      { title: 'Elsevier — The Publishing Oligopoly (2013 annual report)', source: 'Restricted · Elsevier.com', quotes: 2, annotations: 3, preview: '"Operating margins of 37.3% in 2013, outperforming both technology and pharmaceutical sectors."' },
                      { title: 'Nature — Peer Review under the Microscope', source: 'Restricted · Nature.com · Captured 2025-11-08', quotes: 1, annotations: 2, preview: '"The average reviewer spends 8.5 hours per manuscript review — labour that accrues entirely to the publisher."' },
                    ].map((item, i) => (
                      <div key={i} style={lb.privateItem}>
                        <div style={lb.privateItemHeader}>
                          <div style={lb.privateItemLock}>
                            <svg width={13} height={13} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="3" y="7" width="10" height="7" rx="1"/><path d="M5 7V5a3 3 0 016 0v2"/></svg>
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={lb.privateItemTitle}>{item.title}</div>
                            <div style={lb.privateItemSource}>{item.source}</div>
                          </div>
                          <div style={lb.privateItemStats}>
                            <span>{item.quotes} quotes</span>
                            <span style={lb.privateItemDot}>·</span>
                            <span>{item.annotations} annotations</span>
                          </div>
                        </div>
                        <div style={lb.privateItemPreview}>{item.preview}</div>
                        <div style={lb.privateItemActions}>
                          <button style={lb.privateBtn}>View annotations</button>
                          <button style={lb.privateBtn}>Use in paper</button>
                        </div>
                      </div>
                    ))}
                    <button style={lb.privateAddBtn}>
                      <svg width={13} height={13} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M8 2v12M2 8h12"/></svg>
                      Add quote or annotation from restricted source
                    </button>
                  </div>
                </div>
              )}

              {/* ----- Source-as-tab detail view ----- */}
              {activeSource && (
                <div style={lb.detailFull}>
                  <div style={lb.detailHeader}>
                    <div style={{ ...lb.typeIcon, color: 'oklch(0.42 0.14 260)' }}>
                      <SourceIcon type={activeSource.type} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={lb.detailType}>{activeSource.type.toUpperCase()}</div>
                      <div style={lb.detailTitle}>{activeSource.title}</div>
                      <div style={lb.detailMeta}>{activeSource.authors} · {activeSource.journal}, {activeSource.year}</div>
                    </div>
                  </div>

                  <div style={lb.detailGrid}>
                    <div style={lb.detailCard}>
                      <div style={lb.detailLabel}>License</div>
                      <span style={{ ...lb.licenseTag, ...LICENSE_COLOR[activeSource.license] }}>{activeSource.license}</span>
                    </div>
                    <div style={lb.detailCard}>
                      <div style={lb.detailLabel}>Status</div>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {['unread','reading','read'].map(s => (
                          <span key={s} style={{ ...lb.statusChip, ...(activeSource.status === s ? lb.statusChipActive : {}) }}>{s}</span>
                        ))}
                      </div>
                    </div>
                    <div style={lb.detailCard}>
                      <div style={lb.detailLabel}>Linked paper</div>
                      <div style={{ fontSize: 13, color: activeSource.paper ? 'oklch(0.42 0.14 260)' : 'oklch(0.6 0.01 80)', fontFamily: 'var(--font-ui)' }}>
                        {activeSource.paper || 'Not linked'}
                      </div>
                    </div>
                    <div style={{ ...lb.detailCard, gridColumn: '1 / -1' }}>
                      <div style={lb.detailLabel}>Tags</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                        {activeSource.tags.map(t => <span key={t} style={lb.tag}>{t}</span>)}
                      </div>
                    </div>
                  </div>

                  <div style={lb.detailActions}>
                    <button style={lb.actionBtn} onClick={() => onOpenPaper && onOpenPaper(activeSource.paper)}>Open in Editor</button>
                    <button style={{ ...lb.actionBtn, ...lb.actionBtnSecondary }}>Ask about this source</button>
                  </div>
                </div>
              )}

              {/* ----- Paper tab placeholder ----- */}
              {activePaper && (
                <div style={lb.detailFull}>
                  <div style={lb.detailHeader}>
                    <div style={{ ...lb.typeIcon, color: 'oklch(0.42 0.14 260)' }}><CatIcon id="pdf" /></div>
                    <div style={{ flex: 1 }}>
                      <div style={lb.detailType}>PAPER WORKSPACE</div>
                      <div style={lb.detailTitle}>{activePaper.label}</div>
                      <div style={lb.detailMeta}>Linked sources, drafts and notes from this paper.</div>
                    </div>
                  </div>
                  <div style={lb.detailActions}>
                    <button style={lb.actionBtn} onClick={() => onOpenPaper && onOpenPaper(activePaper.id)}>Open in Editor</button>
                  </div>
                </div>
              )}

              {/* ----- Browse & Capture browser ----- */}
              {showBrowser && activeTabObj?.kind !== 'source' && activeTabObj?.kind !== 'paper' && filter !== 'private' && (
                <div style={lb.browser}>
                  <div style={lb.browserChrome}>
                    <div style={lb.browserNav}>
                      <button style={lb.navBtn}>←</button>
                      <button style={lb.navBtn}>→</button>
                      <div style={lb.urlBarWrap}>
                        <svg width={11} height={11} viewBox="0 0 16 16" fill="none" stroke="oklch(0.55 0.08 170)" strokeWidth="1.5"><rect x="2" y="2" width="12" height="12" rx="2"/><path d="M5 8h6M8 5v6"/></svg>
                        <input
                          style={lb.urlBar}
                          value={browserInput}
                          onChange={e => setBrowserInput(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && navigateTo(browserUrl)}
                        />
                      </div>
                    </div>
                    <div style={lb.quickLinks}>
                      {Object.keys(BROWSER_PAGES).map(domain => (
                        <button key={domain}
                          style={{ ...lb.quickLink, ...(browserUrl === domain ? lb.quickLinkActive : {}) }}
                          onClick={() => navigateTo(domain)}>
                          {domain}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div style={lb.browserContent}>
                    <div style={lb.browserPageTitle}>{currentPage.title}</div>
                    <div style={lb.browserResultList}>
                      {currentPage.content.map((item, i) => (
                        <div key={i} style={lb.browserResult}>
                          <div style={lb.browserResultTop}>
                            <span style={lb.browserResultYear}>{item.year}</span>
                            {item.id && <span style={lb.browserResultId}>{item.id}</span>}
                            <span style={{ ...lb.licenseTag, ...LICENSE_COLOR[item.license], marginLeft: 'auto' }}>
                              {item.license}
                            </span>
                          </div>
                          <div style={lb.browserResultTitle}>{item.title}</div>
                          <div style={lb.browserResultAuthors}>{item.authors}</div>
                          <button
                            style={{ ...lb.captureBtn, ...(captured.has(item.title) ? lb.captureBtnDone : {}) }}
                            onClick={() => captureSource(item)}
                            disabled={captured.has(item.title)}
                          >
                            {captured.has(item.title)
                              ? <><svg width={11} height={11} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 8l4 4 6-7"/></svg> Captured</>
                              : <><svg width={11} height={11} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M8 2v10M4 8l4 4 4-4"/><path d="M2 14h12"/></svg> Capture to Library</>}
                          </button>
                        </div>
                      ))}
                    </div>
                    <div style={lb.browserFootnote}>
                      Sources are always captured to the global library first. Associate them to a paper from within the Paper editor.
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* ====== STATUS BAR ====== */}
      <footer style={lb.statusBar}>
        <span style={lb.statusItem}>
          <svg width={11} height={11} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><ellipse cx="8" cy="4" rx="5" ry="2"/><path d="M3 4v8c0 1.1 2.24 2 5 2s5-.9 5-2V4"/><path d="M3 8c0 1.1 2.24 2 5 2s5-.9 5-2"/></svg>
          {sources.length} sources
        </span>
        <span style={lb.statusSep}>·</span>
        <span style={lb.statusItem}>
          <svg width={11} height={11} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="3" y="7" width="10" height="7" rx="1"/><path d="M5 7V5a3 3 0 016 0"/></svg>
          {counts.oa} open access
        </span>
        <span style={lb.statusSep}>·</span>
        <span style={lb.statusItem}>
          <svg width={11} height={11} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="3" y="7" width="10" height="7" rx="1"/><path d="M5 7V5a3 3 0 016 0v2"/></svg>
          {counts.licensed} licensed
        </span>
        <span style={{ marginLeft: 'auto', ...lb.statusItem }}>
          <svg width={11} height={11} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="8" r="6"/><path d="M5 8l2 2 4-4"/></svg>
          Local-first · Encrypted
        </span>
      </footer>
    </div>
  );
}

// ===== Sidebar item =====
function SideItem({ active, onClick, icon, label, badge, badgeKind = 'neutral' }) {
  const [hover, setHover] = React.useState(false);
  const badgeStyle = badgeKind === 'oa'
    ? { background: 'oklch(0.93 0.07 160)', color: 'oklch(0.35 0.12 160)' }
    : badgeKind === 'licensed'
    ? { background: 'oklch(0.94 0.05 60)', color: 'oklch(0.45 0.1 60)' }
    : badgeKind === 'private'
    ? { background: 'oklch(0.94 0.05 25)', color: 'oklch(0.45 0.12 25)' }
    : { background: 'oklch(0.94 0.008 80)', color: 'oklch(0.5 0.01 80)' };
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        ...lb.sideItem,
        background: active ? '#fff' : hover ? 'oklch(0.98 0.005 80)' : 'transparent',
        color: active ? 'oklch(0.13 0.015 80)' : 'oklch(0.4 0.01 80)',
        fontWeight: active ? 600 : 500,
        boxShadow: active ? 'inset 2px 0 0 oklch(0.42 0.14 260)' : 'none',
      }}
    >
      <span style={lb.sideItemIcon}>{icon}</span>
      <span style={lb.sideItemLabel}>{label}</span>
      {badge != null && <span style={{ ...lb.sideBadge, ...badgeStyle }}>{badge}</span>}
    </button>
  );
}

// ============================================================ STYLES
const lb = {
  root: { display: 'flex', flexDirection: 'column', height: '100%', background: 'oklch(0.985 0.006 80)', overflow: 'hidden' },

  // top bar
  topbar: {
    display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
    padding: '24px 32px 16px', borderBottom: '1px solid oklch(0.92 0.008 80)',
    background: '#fff', flexShrink: 0, gap: 18,
  },
  topbarLeft: { display: 'flex', alignItems: 'flex-end' },
  topbarRight: { display: 'flex', gap: 10, alignItems: 'center' },
  breadcrumb: { fontSize: 11.5, color: 'oklch(0.55 0.01 80)', marginBottom: 6, fontFamily: 'var(--font-mono)' },
  title: { fontSize: 26, fontWeight: 700, color: 'oklch(0.13 0.015 80)', fontFamily: 'var(--font-display)', margin: 0, letterSpacing: '-0.02em', lineHeight: 1 },

  viewToggle: {
    display: 'flex', gap: 2, background: 'oklch(0.95 0.008 80)',
    padding: 3, borderRadius: 8, border: '1px solid oklch(0.91 0.008 80)',
  },
  viewOpt: {
    display: 'flex', alignItems: 'center', gap: 6,
    padding: '6px 12px', borderRadius: 6, border: 'none',
    background: 'none', cursor: 'pointer', fontSize: 12.5,
    color: 'oklch(0.5 0.01 80)', fontFamily: 'var(--font-ui)', fontWeight: 500,
    transition: 'all 0.15s',
  },
  viewOptActive: {
    background: '#fff', color: 'oklch(0.13 0.015 80)',
    boxShadow: '0 1px 2px oklch(0 0 0 / 0.05), 0 0 0 0.5px oklch(0.88 0.01 80)',
    fontWeight: 600,
  },

  browserToggle: { display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: '1px solid oklch(0.88 0.02 260)', borderRadius: 7, padding: '7px 14px', fontSize: 13, color: 'oklch(0.42 0.14 260)', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontWeight: 600, transition: 'all 0.15s' },
  browserToggleActive: { background: 'oklch(0.96 0.03 260)', borderColor: 'oklch(0.75 0.08 260)' },
  addBtn: { background: 'oklch(0.42 0.14 260)', color: '#fff', border: 'none', borderRadius: 7, padding: '8px 15px', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-ui)' },

  // body
  body: { display: 'flex', flex: 1, minHeight: 0, overflow: 'hidden' },

  // sidebar
  sidebar: {
    width: 230, flexShrink: 0,
    background: 'oklch(0.975 0.005 80)',
    borderRight: '1px solid oklch(0.92 0.008 80)',
    display: 'flex', flexDirection: 'column', overflow: 'hidden',
    paddingBottom: 10,
  },
  sideHeader: {
    padding: '14px 16px 10px', fontSize: 10.5, fontWeight: 700,
    color: 'oklch(0.5 0.01 80)', textTransform: 'uppercase',
    letterSpacing: '0.08em', fontFamily: 'var(--font-ui)',
  },
  sideSearchWrap: { position: 'relative', padding: '0 12px 10px' },
  sideSearch: {
    width: '100%', padding: '6px 10px 6px 28px', fontSize: 12,
    border: '1px solid oklch(0.91 0.008 80)', borderRadius: 6,
    background: '#fff', color: 'oklch(0.2 0.01 80)',
    outline: 'none', fontFamily: 'var(--font-ui)',
  },
  sideSection: { padding: '8px 0', borderTop: '1px solid oklch(0.92 0.008 80)' },
  sideSectionLabel: {
    padding: '4px 16px 6px', fontSize: 10, fontWeight: 700,
    color: 'oklch(0.55 0.01 80)', textTransform: 'uppercase',
    letterSpacing: '0.08em', fontFamily: 'var(--font-ui)',
  },
  sideItem: {
    display: 'flex', alignItems: 'center', gap: 9,
    width: '100%', textAlign: 'left',
    padding: '6px 16px 6px 16px',
    border: 'none', background: 'none', cursor: 'pointer',
    fontSize: 12.5, fontFamily: 'var(--font-ui)',
    transition: 'background 0.08s',
    position: 'relative',
  },
  sideItemIcon: { display: 'inline-flex', flexShrink: 0, color: 'oklch(0.55 0.01 80)' },
  sideItemLabel: { flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  sideBadge: {
    fontSize: 10, padding: '1px 7px', borderRadius: 10,
    fontFamily: 'var(--font-mono)', fontWeight: 500,
    minWidth: 18, textAlign: 'center',
  },

  // content area
  content: { flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' },

  // tabs bar
  tabsBar: {
    display: 'flex', alignItems: 'stretch',
    background: 'oklch(0.97 0.006 80)',
    borderBottom: '1px solid oklch(0.92 0.008 80)',
    minHeight: 36, flexShrink: 0, paddingRight: 12,
    gap: 0,
  },
  tab: {
    display: 'flex', alignItems: 'center', gap: 7,
    padding: '0 12px', height: 36,
    borderRight: '1px solid oklch(0.93 0.008 80)',
    background: 'oklch(0.97 0.006 80)',
    fontSize: 12.5, color: 'oklch(0.5 0.01 80)',
    cursor: 'pointer', whiteSpace: 'nowrap',
    fontFamily: 'var(--font-ui)',
    maxWidth: 220,
    flexShrink: 0,
  },
  tabActive: {
    background: '#fff', color: 'oklch(0.13 0.015 80)',
    fontWeight: 600, borderBottom: '2px solid oklch(0.42 0.14 260)',
    marginBottom: -1,
  },
  tabIcon: { display: 'inline-flex', color: 'oklch(0.5 0.1 260)' },
  tabLabel: { overflow: 'hidden', textOverflow: 'ellipsis' },
  tabClose: {
    width: 16, height: 16, border: 'none', background: 'none',
    color: 'oklch(0.55 0.01 80)', borderRadius: 3,
    fontSize: 14, cursor: 'pointer', display: 'flex',
    alignItems: 'center', justifyContent: 'center',
    marginLeft: 2,
  },
  tabAdd: {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    border: 'none', background: 'none',
    color: 'oklch(0.55 0.01 80)', padding: '0 12px',
    borderRight: '1px solid oklch(0.93 0.008 80)',
    cursor: 'pointer',
  },
  inlineSearchWrap: { position: 'relative', alignSelf: 'center' },
  inlineSearch: {
    width: 170, padding: '5px 10px 5px 26px', fontSize: 12,
    border: '1px solid oklch(0.91 0.008 80)', borderRadius: 6,
    background: '#fff', color: 'oklch(0.2 0.01 80)',
    outline: 'none', fontFamily: 'var(--font-ui)',
  },

  tabBody: { flex: 1, display: 'flex', minHeight: 0, overflow: 'hidden' },

  // source list
  list: { overflow: 'auto', transition: 'flex 0.25s', minWidth: 0, background: '#fff' },
  listInfoBar: {
    padding: '10px 24px', fontSize: 11.5, color: 'oklch(0.55 0.01 80)',
    fontFamily: 'var(--font-mono)', borderBottom: '1px solid oklch(0.95 0.005 80)',
    background: 'oklch(0.985 0.005 80)',
  },
  captureToast: { display: 'flex', alignItems: 'center', gap: 7, background: 'oklch(0.93 0.07 160)', color: 'oklch(0.32 0.12 160)', fontSize: 13, fontWeight: 600, padding: '10px 24px', fontFamily: 'var(--font-ui)', borderBottom: '1px solid oklch(0.86 0.08 160)' },
  sourceRow: { display: 'flex', alignItems: 'flex-start', gap: 12, padding: '13px 24px', cursor: 'pointer', borderBottom: '1px solid oklch(0.95 0.005 80)', transition: 'background 0.1s' },
  typeIcon: { width: 30, height: 30, borderRadius: 7, background: 'oklch(0.95 0.015 260)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 },
  sourceInfo: { flex: 1, minWidth: 0 },
  sourceTitle: { fontSize: 14, fontWeight: 500, color: 'oklch(0.15 0.01 80)', lineHeight: 1.4, marginBottom: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: 'var(--font-ui)' },
  sourceMeta: { fontSize: 12, color: 'oklch(0.58 0.01 80)', marginBottom: 6, fontFamily: 'var(--font-ui)' },
  sourceTags: { display: 'flex', gap: 5, flexWrap: 'wrap' },
  tag: { background: 'oklch(0.94 0.015 80)', color: 'oklch(0.4 0.02 80)', fontSize: 11, padding: '2px 7px', borderRadius: 4, fontFamily: 'var(--font-ui)' },
  licenseTag: { fontSize: 11, padding: '2px 7px', borderRadius: 4, fontWeight: 600, fontFamily: 'var(--font-ui)' },
  sourceRight: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, paddingTop: 4 },
  statusDot: { width: 8, height: 8, borderRadius: '50%', flexShrink: 0 },
  emptyList: { padding: '40px 24px', textAlign: 'center', color: 'oklch(0.6 0.01 80)', fontFamily: 'var(--font-ui)', fontSize: 13 },

  // browser (Browse & Capture)
  browser: { flex: 1, borderLeft: '1px solid oklch(0.92 0.008 80)', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#fff', minWidth: 0 },
  browserChrome: { background: 'oklch(0.97 0.006 80)', borderBottom: '1px solid oklch(0.91 0.008 80)', flexShrink: 0 },
  browserNav: { display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px 8px' },
  navBtn: { width: 26, height: 26, borderRadius: 6, border: '1px solid oklch(0.88 0.01 80)', background: '#fff', cursor: 'pointer', fontSize: 13, color: 'oklch(0.5 0.01 80)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: 'var(--font-ui)' },
  urlBarWrap: { flex: 1, display: 'flex', alignItems: 'center', gap: 7, background: '#fff', border: '1px solid oklch(0.88 0.02 170)', borderRadius: 7, padding: '6px 12px' },
  urlBar: { flex: 1, border: 'none', outline: 'none', fontSize: 12, color: 'oklch(0.3 0.01 80)', fontFamily: 'var(--font-mono)', background: 'transparent' },
  quickLinks: { display: 'flex', gap: 6, padding: '0 14px 10px', flexWrap: 'wrap' },
  quickLink: { fontSize: 11, padding: '3px 10px', borderRadius: 20, border: '1px solid oklch(0.88 0.01 80)', background: 'none', color: 'oklch(0.55 0.01 80)', cursor: 'pointer', fontFamily: 'var(--font-ui)', transition: 'all 0.12s' },
  quickLinkActive: { background: 'oklch(0.96 0.03 260)', borderColor: 'oklch(0.78 0.07 260)', color: 'oklch(0.38 0.12 260)', fontWeight: 600 },
  browserContent: { flex: 1, overflow: 'auto', padding: '16px 20px' },
  browserPageTitle: { fontSize: 13, fontWeight: 600, color: 'oklch(0.35 0.01 80)', fontFamily: 'var(--font-ui)', marginBottom: 14, paddingBottom: 12, borderBottom: '1px solid oklch(0.93 0.005 80)' },
  browserResultList: { display: 'flex', flexDirection: 'column', gap: 12 },
  browserResult: { border: '1px solid oklch(0.91 0.008 80)', borderRadius: 10, padding: '13px 15px', background: 'oklch(0.99 0.003 80)' },
  browserResultTop: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 7 },
  browserResultYear: { fontSize: 11, color: 'oklch(0.6 0.01 80)', fontFamily: 'var(--font-ui)' },
  browserResultId: { fontSize: 11, color: 'oklch(0.42 0.12 260)', fontFamily: 'var(--font-mono)', background: 'oklch(0.95 0.02 260)', padding: '1px 6px', borderRadius: 3 },
  browserResultTitle: { fontSize: 14, fontWeight: 600, color: 'oklch(0.15 0.01 80)', lineHeight: 1.4, marginBottom: 4, fontFamily: 'var(--font-ui)' },
  browserResultAuthors: { fontSize: 12, color: 'oklch(0.55 0.01 80)', fontFamily: 'var(--font-ui)', marginBottom: 10 },
  captureBtn: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: 'oklch(0.38 0.14 260)', background: 'oklch(0.95 0.03 260)', border: '1.5px solid oklch(0.82 0.08 260)', borderRadius: 7, padding: '6px 14px', cursor: 'pointer', fontFamily: 'var(--font-ui)', transition: 'all 0.15s' },
  captureBtnDone: { color: 'oklch(0.35 0.12 160)', background: 'oklch(0.93 0.07 160)', borderColor: 'oklch(0.82 0.08 160)', cursor: 'default' },
  browserFootnote: { fontSize: 11.5, color: 'oklch(0.6 0.01 80)', fontFamily: 'var(--font-ui)', marginTop: 18, lineHeight: 1.6, fontStyle: 'italic', padding: '12px 14px', background: 'oklch(0.97 0.005 80)', borderRadius: 8 },

  // ----- Source detail (tab full view) -----
  detailFull: { flex: 1, overflow: 'auto', background: '#fff', padding: '28px 36px', display: 'flex', flexDirection: 'column' },
  detailHeader: { display: 'flex', alignItems: 'flex-start', gap: 14, paddingBottom: 22, borderBottom: '1px solid oklch(0.93 0.008 80)', marginBottom: 22 },
  detailType: { fontSize: 11, fontWeight: 700, color: 'oklch(0.55 0.08 260)', letterSpacing: '0.08em', fontFamily: 'var(--font-ui)', marginBottom: 6 },
  detailTitle: { fontSize: 22, fontWeight: 700, color: 'oklch(0.13 0.015 80)', lineHeight: 1.25, marginBottom: 8, fontFamily: 'var(--font-display)', letterSpacing: '-0.01em' },
  detailMeta: { fontSize: 13, color: 'oklch(0.5 0.01 80)', fontFamily: 'var(--font-ui)' },
  detailGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 22 },
  detailCard: { background: 'oklch(0.985 0.005 80)', border: '1px solid oklch(0.92 0.008 80)', borderRadius: 8, padding: '14px 16px' },
  detailLabel: { fontSize: 10.5, fontWeight: 700, color: 'oklch(0.55 0.01 80)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8, fontFamily: 'var(--font-ui)' },
  statusChip: { fontSize: 12, padding: '3px 9px', borderRadius: 5, border: '1px solid oklch(0.88 0.01 80)', color: 'oklch(0.55 0.01 80)', cursor: 'pointer', fontFamily: 'var(--font-ui)' },
  statusChipActive: { background: 'oklch(0.55 0.12 170)', borderColor: 'oklch(0.55 0.12 170)', color: '#fff' },
  detailActions: { display: 'flex', gap: 10 },
  actionBtn: { padding: '9px 18px', borderRadius: 7, background: 'oklch(0.42 0.14 260)', color: '#fff', border: 'none', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-ui)' },
  actionBtnSecondary: { background: 'none', border: '1px solid oklch(0.88 0.02 260)', color: 'oklch(0.42 0.14 260)' },

  // ----- PRIVATE -----
  privateRoot: { flex: 1, overflow: 'auto', padding: '20px 32px 28px', display: 'flex', flexDirection: 'column', gap: 16, background: '#fff' },
  privateBanner: { display: 'flex', alignItems: 'flex-start', gap: 14, background: 'oklch(0.96 0.02 30)', border: '1px solid oklch(0.88 0.06 30)', borderRadius: 10, padding: '16px 20px' },
  privateBannerIcon: { color: 'oklch(0.4 0.1 30)', flexShrink: 0, lineHeight: 1, marginTop: 2 },
  privateBannerTitle: { fontSize: 15, fontWeight: 700, color: 'oklch(0.28 0.08 30)', fontFamily: 'var(--font-ui)', marginBottom: 4 },
  privateBannerSub: { fontSize: 13, color: 'oklch(0.4 0.06 30)', fontFamily: 'var(--font-ui)', lineHeight: 1.5 },
  privateLegal: { display: 'flex', alignItems: 'flex-start', gap: 10, background: 'oklch(0.97 0.01 80)', border: '1px solid oklch(0.9 0.01 80)', borderRadius: 8, padding: '12px 16px', fontSize: 12.5, color: 'oklch(0.4 0.01 80)', fontFamily: 'var(--font-ui)', lineHeight: 1.6 },
  privateItems: { display: 'flex', flexDirection: 'column', gap: 10 },
  privateItem: { background: '#fff', border: '1px solid oklch(0.9 0.01 80)', borderRadius: 10, padding: '14px 18px', borderLeft: '3px solid oklch(0.55 0.14 20)' },
  privateItemHeader: { display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 9 },
  privateItemLock: { color: 'oklch(0.5 0.1 30)', flexShrink: 0, marginTop: 1 },
  privateItemTitle: { fontSize: 14, fontWeight: 600, color: 'oklch(0.2 0.01 80)', fontFamily: 'var(--font-ui)', lineHeight: 1.4, marginBottom: 3 },
  privateItemSource: { fontSize: 11.5, color: 'oklch(0.55 0.06 30)', fontFamily: 'var(--font-ui)' },
  privateItemStats: { display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'oklch(0.6 0.01 80)', fontFamily: 'var(--font-ui)', flexShrink: 0, whiteSpace: 'nowrap' },
  privateItemDot: { color: 'oklch(0.78 0.01 80)' },
  privateItemPreview: { fontSize: 13, color: 'oklch(0.35 0.02 80)', fontFamily: 'Georgia, serif', fontStyle: 'italic', lineHeight: 1.7, background: 'oklch(0.97 0.008 80)', borderRadius: 6, padding: '10px 14px', marginBottom: 10, borderLeft: '2px solid oklch(0.84 0.04 80)' },
  privateItemActions: { display: 'flex', gap: 8 },
  privateBtn: { fontSize: 12, fontWeight: 600, padding: '5px 12px', borderRadius: 6, border: '1px solid oklch(0.88 0.01 80)', background: 'none', color: 'oklch(0.45 0.01 80)', cursor: 'pointer', fontFamily: 'var(--font-ui)' },
  privateAddBtn: { display: 'flex', alignItems: 'center', gap: 8, padding: '12px 18px', borderRadius: 10, border: '1.5px dashed oklch(0.82 0.04 30)', background: 'none', cursor: 'pointer', fontSize: 13, color: 'oklch(0.5 0.08 30)', fontFamily: 'var(--font-ui)', width: '100%', justifyContent: 'center' },

  // ----- Status bar -----
  statusBar: {
    height: 26, display: 'flex', alignItems: 'center',
    padding: '0 14px', gap: 10,
    background: 'oklch(0.42 0.14 260)',
    color: 'oklch(0.99 0.005 260 / 0.85)',
    fontSize: 11, fontFamily: 'var(--font-ui)',
    flexShrink: 0,
  },
  statusItem: { display: 'flex', alignItems: 'center', gap: 5 },
  statusSep: { opacity: 0.5 },
};

Object.assign(window, { LibraryView });
