export interface FileNode {
  name: string
  sortKey: string
  path: string
  content: string
}

export interface FolderNode {
  name: string
  sortKey: string
  children: (FolderNode | FileNode)[]
}

export function isFile(node: FolderNode | FileNode): node is FileNode {
  return 'content' in node
}

function stripMd(name: string) {
  return name.replace(/\.md$/, '')
}

// 去掉 "01-" 这样的数字前缀，让树显示更干净
function stripNumPrefix(name: string) {
  return name.replace(/^\d{2}-/, '')
}

function buildTreeFromModules(
  modules: Record<string, string>,
  // 用于从路径中提取相对部分的正则
  stripPattern: RegExp,
  rootName: string,
): FolderNode {
  const root: FolderNode = { name: rootName, sortKey: rootName, children: [] }

  for (const [path, content] of Object.entries(modules)) {
    const relative = path.replace(stripPattern, '')
    const parts = relative.split('/')
    let node = root

    for (let i = 0; i < parts.length - 1; i++) {
      const rawPart = parts[i]
      const folderName = stripNumPrefix(rawPart)
      let folder = node.children.find(c => !isFile(c) && c.sortKey === rawPart) as FolderNode | undefined
      if (!folder) {
        folder = { name: folderName, sortKey: rawPart, children: [] }
        node.children.push(folder)
      }
      node = folder
    }

    const fileName = parts[parts.length - 1]
    node.children.push({
      name: stripNumPrefix(stripMd(fileName)),
      sortKey: stripMd(fileName),
      path,
      content,
    })
  }

  sortNode(root)
  return root
}

function sortNode(node: FolderNode) {
  node.children.sort((a, b) => {
    const aIsFolder = !isFile(a)
    const bIsFolder = !isFile(b)
    if (aIsFolder && !bIsFolder) return -1
    if (!aIsFolder && bIsFolder) return 1
    return a.sortKey.localeCompare(b.sortKey, 'zh')
  })
  for (const child of node.children) {
    if (!isFile(child)) sortNode(child)
  }
}

function flatFilesFromTree(root: FolderNode): FileNode[] {
  const result: FileNode[] = []
  function walk(node: FolderNode) {
    for (const child of node.children) {
      if (isFile(child)) result.push(child)
      else walk(child)
    }
  }
  walk(root)
  return result
}

// ── 旧知识库 ──────────────────────────────────────────────
const oldModules = import.meta.glob('../content/知识库/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export const oldTree = buildTreeFromModules(
  oldModules,
  /^.*知识库\//,
  '知识库',
)
export const oldFiles = flatFilesFromTree(oldTree)

// ── 系列总设定 ───────────────────────────────────────────
const seriesModules = import.meta.glob('../content/知识库V2/系列总设定/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export const seriesTree = buildTreeFromModules(
  seriesModules,
  /^.*系列总设定\//,
  '系列总设定',
)
export const seriesFiles = flatFilesFromTree(seriesTree)

// ── 第一部独立设定 ────────────────────────────────────────
const vol1Modules = import.meta.glob('../content/知识库V2/第一部独立设定/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export const vol1Tree = buildTreeFromModules(
  vol1Modules,
  /^.*第一部独立设定\//,
  '第一部设定',
)
export const vol1Files = flatFilesFromTree(vol1Tree)

// 兼容旧接口
export function buildTree() { return oldTree }
export function flatFiles() { return oldFiles }
