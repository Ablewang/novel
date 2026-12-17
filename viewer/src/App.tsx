import { useState, useMemo, useRef, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {
  oldTree, oldFiles,
  seriesTree, seriesFiles,
  vol1Tree, vol1Files,
  isFile,
  type FileNode, type FolderNode,
} from './files'

type Tab = 'story' | 'old' | 'series' | 'vol1' | 'maps'
type MapTab = 'bluestar' | 'series'

const TAB_LABELS: Record<Tab, string> = {
  story: '故事入口',
  old: '知识库 v1',
  series: '系列设定 v2',
  vol1: '第一部 v2',
  maps: '地图图集 v2',
}

// ── 地图分组定义 ─────────────────────────────────────────

interface MapSheet {
  id: string
  label: string
  hash: string  // 传给 iframe 的 #map-N 或 #map-id
}

interface MapGroup {
  name: string
  sheets: MapSheet[]
}

const BLUESTAR_GROUPS: MapGroup[] = [
  {
    name: '蓝星（现实）',
    sheets: [
      { id: 'world',      label: '01 蓝星全球节点',              hash: '#map-1' },
      { id: 'china',      label: '02 华夏与主线设施',             hash: '#map-2' },
      { id: 'cities',     label: '14 临江·宁川街区',              hash: '#map-14' },
      { id: 'oldstation', label: '15 临江·旧试验站救援场',         hash: '#map-15' },
      { id: 'kunlun',     label: '16 西宁中转·昆仑维护驻区',      hash: '#map-16' },
      { id: 'towers',     label: '17 太平洋通天塔·南极连接塔',    hash: '#map-17' },
    ],
  },
  {
    name: '澄岚大陆（总览）',
    sheets: [
      { id: 'continent', label: '03 澄岚·银河承接全境',          hash: '#map-3' },
      { id: 'local',     label: '04 澄岚·初渡六区方位',          hash: '#map-4' },
      { id: 'districts', label: '05 澄岚·九域分区与试炼',        hash: '#map-5' },
      { id: 'scale',     label: '06 初渡六区·尺度与主干路线',    hash: '#map-6' },
      { id: 'itinerary', label: '07 苏木·九个月双侧路线',        hash: '#map-7' },
    ],
  },
  {
    name: '初渡六区（主线场景）',
    sheets: [
      { id: 'shore-scenes',   label: '08 南·初渡岸与初渡台',      hash: '#map-8' },
      { id: 'basin-scenes',   label: '09 中·栖衡城与泵站工坊',    hash: '#map-9' },
      { id: 'ridge-scenes',   label: '10 西·赤脊矿岭旧驮道',      hash: '#map-10' },
      { id: 'valley-scenes',  label: '11 东·雾汀河谷悬桥泵站',    hash: '#map-11' },
      { id: 'wetland-scenes', label: '12 东北·照潮湿地石道渡口',  hash: '#map-12' },
      { id: 'plateau-scenes', label: '13 北·镜井台地维护夹层',    hash: '#map-13' },
    ],
  },
  {
    name: '澄岚九域（区域）',
    sheets: [
      { id: 'regional-Q01', label: '18 北·朔风域',     hash: '#map-18' },
      { id: 'regional-Q02', label: '19 东北·岐灯域',   hash: '#map-19' },
      { id: 'regional-Q03', label: '20 东·长澜域',     hash: '#map-20' },
      { id: 'regional-Q04', label: '21 东南·万岬域',   hash: '#map-21' },
      { id: 'regional-Q05', label: '22 南·青溟域',     hash: '#map-22' },
      { id: 'regional-Q06', label: '23 西南·沉星域',   hash: '#map-23' },
      { id: 'regional-Q07', label: '24 西·焚砂域',     hash: '#map-24' },
      { id: 'regional-Q08', label: '25 西北·玄雪域',   hash: '#map-25' },
      { id: 'regional-Q09', label: '26 中央·天衡中域', hash: '#map-26' },
    ],
  },
  {
    name: '十二城国',
    sheets: [
      { id: 'power-scenes-27', label: '27 霜衡诸城盟·北辰边庭·岐灯海邦', hash: '#map-27' },
      { id: 'power-scenes-28', label: '28 离火诸绿洲·断岳山盟·澄鉴湖邦', hash: '#map-28' },
      { id: 'power-scenes-29', label: '29 天衡王朝·青蘅林契·长澜河国',   hash: '#map-29' },
      { id: 'power-scenes-30', label: '30 万岬港盟·云麓诸山国·藏曜边联', hash: '#map-30' },
    ],
  },
  {
    name: '十六门派',
    sheets: [
      { id: 'power-scenes-31', label: '31 霜衡道院·北辰剑宗·听潮阁·离火宗', hash: '#map-31' },
      { id: 'power-scenes-32', label: '32 断岳门·千炉山·星律书院·澄鉴宫',   hash: '#map-32' },
      { id: 'power-scenes-33', label: '33 天衡正院·百川剑盟·青蘅谷·万木宗', hash: '#map-33' },
      { id: 'power-scenes-34', label: '34 长澜剑府·沧岬门·云麓宗·藏曜楼',   hash: '#map-34' },
    ],
  },
  {
    name: '福地·秘境·绝地',
    sheets: [
      { id: 'wonder-35', label: '35 大陆级福地 F01—F04',   hash: '#map-35' },
      { id: 'wonder-36', label: '36 大陆级福地 F05—F08',   hash: '#map-36' },
      { id: 'wonder-37', label: '37 大陆级福地 F09—F12',   hash: '#map-37' },
      { id: 'wonder-38', label: '38 大陆级秘境 M01—M04',   hash: '#map-38' },
      { id: 'wonder-39', label: '39 大陆级秘境 M05—M08',   hash: '#map-39' },
      { id: 'wonder-40', label: '40 大陆级秘境 M09—M12',   hash: '#map-40' },
      { id: 'wonder-41', label: '41 全境绝地 J01—J04',     hash: '#map-41' },
      { id: 'wonder-42', label: '42 全境绝地 J05—J08',     hash: '#map-42' },
      { id: 'wonder-43', label: '43 初渡奇境 C37—C40',     hash: '#map-43' },
      { id: 'wonder-44', label: '44 初渡奇境 C41—C44',     hash: '#map-44' },
      { id: 'wonder-45', label: '45 初渡奇境 C45—C48',     hash: '#map-45' },
    ],
  },
  {
    name: '独立练场（L01—L20）',
    sheets: [
      { id: 'wonder-46', label: '46 练场 L01—L04', hash: '#map-46' },
      { id: 'wonder-47', label: '47 练场 L05—L08', hash: '#map-47' },
      { id: 'wonder-48', label: '48 练场 L09—L12', hash: '#map-48' },
      { id: 'wonder-49', label: '49 练场 L13—L16', hash: '#map-49' },
      { id: 'wonder-50', label: '50 练场 L17—L20', hash: '#map-50' },
    ],
  },
]

const SERIES_GROUPS: MapGroup[] = [
  {
    name: '三层宇宙结构',
    sheets: [
      { id: 'S01', label: 'S01 三层九格存在结构与上下适配',      hash: '#map-1' },
      { id: 'S02', label: 'S02 归墟六基础大陆拓扑',              hash: '#map-2' },
      { id: 'S03', label: 'S03 极渊地下折叠晶格与四项认证',      hash: '#map-3' },
    ],
  },
  {
    name: '文明·设施·物流',
    sheets: [
      { id: 'S04', label: 'S04 四文明与三条实体物流',             hash: '#map-4' },
      { id: 'S05', label: 'S05 溯源柱·炼神塔·擂台与时渊',       hash: '#map-5' },
    ],
  },
  {
    name: '母界·遗产·远期',
    sheets: [
      { id: 'S06', label: 'S06 母界·穗庭·囚域与随机漂流',       hash: '#map-6' },
      { id: 'S07', label: 'S07 上古六遗产·十二席与跨文明责任',   hash: '#map-7' },
      { id: 'S08', label: 'S08 远期旅程·三层耦合围困与迁接',     hash: '#map-8' },
    ],
  },
]


function FolderItem({
  node,
  selected,
  onSelect,
  defaultOpen = false,
}: {
  node: FolderNode
  selected: string | null
  onSelect: (f: FileNode) => void
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="tree-folder">
      <div className="tree-folder-name" onClick={() => setOpen(o => !o)}>
        <span className={`arrow ${open ? 'open' : ''}`}>▶</span>
        {node.name}
      </div>
      {open && (
        <div className="tree-files">
          {node.children.map(child =>
            isFile(child) ? (
              <div
                key={child.path}
                className={`tree-file ${selected === child.path ? 'active' : ''}`}
                onClick={() => onSelect(child)}
                title={child.name}
              >
                {child.name}
              </div>
            ) : (
              <FolderItem
                key={child.name}
                node={child}
                selected={selected}
                onSelect={onSelect}
              />
            )
          )}
        </div>
      )}
    </div>
  )
}

function breadcrumb(path: string, prefix: RegExp) {
  return path
    .replace(prefix, '')
    .replace(/\.md$/, '')
    .split('/')
    .map(s => s.replace(/^\d{2}-/, ''))
}

// 单个 md 阅读面板（侧边树 + 内容区）
function MdPanel({
  tree,
  allFiles,
  pathPrefix,
  defaultOpenFolders = [],
  sidebarOpen,
  setSidebarOpen,
}: {
  tree: FolderNode
  allFiles: FileNode[]
  pathPrefix: RegExp
  defaultOpenFolders?: string[]
  sidebarOpen: boolean
  setSidebarOpen: (v: boolean) => void
}) {
  const [selected, setSelected] = useState<FileNode | null>(null)
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    if (!query.trim()) return null
    const q = query.trim().toLowerCase()
    return allFiles.filter(
      f => f.name.toLowerCase().includes(q) || f.content.toLowerCase().includes(q)
    )
  }, [query, allFiles])

  const crumbs = selected ? breadcrumb(selected.path, pathPrefix) : []

  function selectFile(f: FileNode) {
    setSelected(f)
    setQuery('')
    setSidebarOpen(false)
  }

  return (
    <>
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-search">
          <input
            placeholder="搜索文件或内容…"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
        <div className="sidebar-tree">
          {filtered ? (
            filtered.length === 0 ? (
              <div style={{ padding: '16px', color: 'var(--text-muted)', fontSize: 13 }}>
                没有匹配的文件
              </div>
            ) : (
              filtered.map(f => (
                <div
                  key={f.path}
                  className={`tree-file ${selected?.path === f.path ? 'active' : ''}`}
                  onClick={() => selectFile(f)}
                  title={f.path}
                >
                  {f.name}
                </div>
              ))
            )
          ) : (
            tree.children.map(child =>
              isFile(child) ? (
                <div
                  key={child.path}
                  className={`tree-file ${selected?.path === child.path ? 'active' : ''}`}
                  onClick={() => selectFile(child)}
                >
                  {child.name}
                </div>
              ) : (
                <FolderItem
                  key={child.name}
                  node={child}
                  selected={selected?.path ?? null}
                  onSelect={selectFile}
                  defaultOpen={defaultOpenFolders.includes(child.name)}
                />
              )
            )
          )}
        </div>
      </aside>

      <div className="main">
        <div className="main-header">
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
          {crumbs.map((c, i) => (
            <span key={i}>
              {i > 0 && <span className="breadcrumb-sep"> / </span>}
              <span className={i === crumbs.length - 1 ? 'breadcrumb-current' : ''}>{c}</span>
            </span>
          ))}
        </div>
        <div className="main-content">
          {selected ? (
            <div className="md">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {selected.content}
              </ReactMarkdown>
            </div>
          ) : (
            <div className="empty-state">
              <div className="icon">📂</div>
              <div className="hint">从左侧选择一个文件</div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

// 故事入口面板（内容来自 知识库V2/第一部独立设定/00-故事入口.md）
function StoryPanel() {
  const entry = useMemo(
    () => vol1Files.find(f => f.path.endsWith('00-故事入口.md')),
    []
  )
  const content = entry?.content ?? ''
  const titleMatch = content.match(/^#\s+(.+)\n?/)
  const title = titleMatch?.[1] ?? '归墟'
  const body = titleMatch ? content.slice(titleMatch[0].length) : content

  return (
    <div className="story-panel">
      <div className="md story-md">
        {entry ? (
          <>
            <div className="story-title-row">
              <img src="/favicon.svg?v=2" alt="" className="story-brand-logo" />
              <h1 className="story-title">{title}</h1>
            </div>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{body}</ReactMarkdown>
          </>
        ) : (
          <div className="empty-state">
            <div className="icon">📖</div>
            <div className="hint">未找到 00-故事入口.md</div>
          </div>
        )}
      </div>
    </div>
  )
}

// 地图面板
function MapsPanel() {
  const [mapTab, setMapTab] = useState<MapTab>('bluestar')
  const [selectedSheet, setSelectedSheet] = useState<MapSheet>(BLUESTAR_GROUPS[0].sheets[0])
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {}
    BLUESTAR_GROUPS.forEach(g => { init[g.name] = true })
    SERIES_GROUPS.forEach(g => { init[g.name] = true })
    return init
  })
  const bluestarRef = useRef<HTMLIFrameElement>(null)
  const seriesRef = useRef<HTMLIFrameElement>(null)

  const BASE_URLS: Record<MapTab, string> = {
    bluestar: '/maps/蓝星与澄岚地图图集.html',
    series:   '/maps/系列图册/系列宏观地图图集.html',
  }

  const groups = mapTab === 'bluestar' ? BLUESTAR_GROUPS : SERIES_GROUPS

  function switchMapTab(t: MapTab) {
    setMapTab(t)
    const defaultSheet = (t === 'bluestar' ? BLUESTAR_GROUPS : SERIES_GROUPS)[0].sheets[0]
    setSelectedSheet(defaultSheet)
  }

  function selectSheet(sheet: MapSheet) {
    setSelectedSheet(sheet)
    const ref = mapTab === 'bluestar' ? bluestarRef : seriesRef
    if (ref.current) {
      try {
        // 页面已加载：直接修改 hash，不重载 iframe
        const cw = ref.current.contentWindow
        if (cw && cw.location.href && !cw.location.href.startsWith('about:')) {
          cw.location.hash = sheet.hash.replace('#', '')
          cw.postMessage({ type: 'goto', hash: sheet.hash }, '*')
        } else {
          // 尚未加载：整体加载到目标 hash
          ref.current.src = BASE_URLS[mapTab] + sheet.hash
        }
      } catch {
        // 跨域保险：重设 src
        ref.current.src = BASE_URLS[mapTab] + sheet.hash
      }
    }
  }

  function toggleGroup(name: string) {
    setOpenGroups(prev => ({ ...prev, [name]: !prev[name] }))
  }

  // iframe 加载完成后跳到当前选中图
  useEffect(() => {
    const ref = mapTab === 'bluestar' ? bluestarRef : seriesRef
    function onLoad() {
      ref.current?.contentWindow?.postMessage({ type: 'goto', hash: selectedSheet.hash }, '*')
    }
    ref.current?.addEventListener('load', onLoad)
    return () => ref.current?.removeEventListener('load', onLoad)
  }, [mapTab, selectedSheet.hash])

  return (
    <div className="maps-panel">
      {/* 顶部：蓝星/系列切换 */}
      <div className="maps-subtabs">
        <button
          className={mapTab === 'bluestar' ? 'active' : ''}
          onClick={() => switchMapTab('bluestar')}
        >
          蓝星与澄岚（50图）
        </button>
        <button
          className={mapTab === 'series' ? 'active' : ''}
          onClick={() => switchMapTab('series')}
        >
          系列宏观（8图）
        </button>
      </div>

      <div className="maps-body">
        {/* 左侧分组导航 */}
        <div className="maps-nav">
          {groups.map(group => (
            <div key={group.name} className="maps-group">
              <div
                className="maps-group-title"
                onClick={() => toggleGroup(group.name)}
              >
                <span className={`arrow ${openGroups[group.name] ? 'open' : ''}`}>▶</span>
                {group.name}
              </div>
              {openGroups[group.name] && (
                <div className="maps-group-items">
                  {group.sheets.map(sheet => (
                    <div
                      key={sheet.id}
                      className={`maps-nav-item ${selectedSheet.id === sheet.id ? 'active' : ''}`}
                      onClick={() => selectSheet(sheet)}
                      title={sheet.label}
                    >
                      {sheet.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 右侧 iframe */}
        <div className="maps-frame-wrap">
          <iframe
            ref={bluestarRef}
            src={BASE_URLS.bluestar + (mapTab === 'bluestar' ? selectedSheet.hash : '')}
            className={`maps-frame ${mapTab === 'bluestar' ? 'visible' : 'hidden'}`}
            title="蓝星与澄岚地图图集"
          />
          <iframe
            ref={seriesRef}
            src={BASE_URLS.series + (mapTab === 'series' ? selectedSheet.hash : '')}
            className={`maps-frame ${mapTab === 'series' ? 'visible' : 'hidden'}`}
            title="系列宏观地图图集"
          />
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [tab, setTab] = useState<Tab>('vol1')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const tabs: Tab[] = ['story', 'vol1', 'series', 'old', 'maps']

  return (
    <div className="app-root">
      {/* 顶部 Tab 栏 */}
      <div className="top-tabs">
        <div className="top-tabs-title"><img src="/favicon.svg?v=2" alt="" className="brand-logo" />归墟知识库</div>
        <nav className="top-tabs-nav">
          {tabs.map(t => (
            <button
              key={t}
              className={`top-tab${tab === t ? ' active' : ''}${t === 'old' ? ' v1' : ''}`}
              onClick={() => { setTab(t); setSidebarOpen(false) }}
            >
              {TAB_LABELS[t]}
            </button>
          ))}
        </nav>
      </div>

      {/* 内容区 */}
      <div className="layout">
        {tab === 'story' && <StoryPanel />}
        {tab === 'old' && (
          <MdPanel
            tree={oldTree}
            allFiles={oldFiles}
            pathPrefix={/^.*知识库\//}
            defaultOpenFolders={['设定', '人物']}
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
          />
        )}
        {tab === 'series' && (
          <MdPanel
            tree={seriesTree}
            allFiles={seriesFiles}
            pathPrefix={/^.*系列总设定\//}
            defaultOpenFolders={['宇宙体系', '文明与远期设定']}
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
          />
        )}
        {tab === 'vol1' && (
          <MdPanel
            tree={vol1Tree}
            allFiles={vol1Files}
            pathPrefix={/^.*第一部独立设定\//}
            defaultOpenFolders={['主剧情', '人物与案件']}
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
          />
        )}
        {tab === 'maps' && <MapsPanel />}
      </div>
    </div>
  )
}
