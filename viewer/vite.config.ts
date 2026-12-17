import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { defineConfig, type Plugin } from 'vite'

const mapsDir = path.resolve(import.meta.dirname, 'content/知识库V2/地图')

// 开发时：把 /maps/* 请求转发到本地地图目录
function mapsDevPlugin(): Plugin {
  return {
    name: 'maps-dev',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/maps', (req, res, next) => {
        const url = req.url ?? '/'
        const filePath = path.join(mapsDir, decodeURIComponent(url))
        if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          const ext = path.extname(filePath).toLowerCase()
          const mimeMap: Record<string, string> = {
            '.html': 'text/html; charset=utf-8',
            '.svg':  'image/svg+xml',
            '.png':  'image/png',
            '.json': 'application/json',
          }
          res.setHeader('Content-Type', mimeMap[ext] ?? 'application/octet-stream')
          fs.createReadStream(filePath).pipe(res)
        } else {
          next()
        }
      })
    },
  }
}

// 构建时：把地图目录复制到 dist/maps/
function mapsBuildPlugin(): Plugin {
  return {
    name: 'maps-build',
    apply: 'build',
    closeBundle() {
      const destDir = path.resolve(import.meta.dirname, 'dist/maps')
      copyDir(mapsDir, destDir)
      console.log('✓ 地图文件已复制到 dist/maps/')
    },
  }
}

function copyDir(src: string, dest: string) {
  fs.mkdirSync(dest, { recursive: true })
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name)
    const destPath = path.join(dest, entry.name)
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath)
    } else {
      fs.copyFileSync(srcPath, destPath)
    }
  }
}

export default defineConfig({
  plugins: [react(), mapsDevPlugin(), mapsBuildPlugin()],
  resolve: {
    alias: {
      '/知识库': path.resolve(import.meta.dirname, 'content/知识库'),
      '/知识库V2': path.resolve(import.meta.dirname, 'content/知识库V2'),
    },
  },
  assetsInclude: ['**/*.svg'],
  server: {
    fs: {
      allow: [
        path.resolve(import.meta.dirname),
      ],
    },
  },
})

