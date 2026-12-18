import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const ROOT = path.dirname(fileURLToPath(import.meta.url))

const MIME: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
}

function serveRootMedia(): Plugin {
  const handler = (req: import('node:http').IncomingMessage, res: import('node:http').ServerResponse, next: () => void) => {
    const rawUrl = (req.url || '/').split('?')[0]
    const rel = decodeURIComponent(rawUrl).replace(/^\/+/, '')
    if (!rel.startsWith('images/') && !rel.startsWith('videos/') && rel !== 'NguyenCuSon_CV.pdf') {
      return next()
    }
    const filePath = path.resolve(ROOT, rel)
    if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      return next()
    }
    const stat = fs.statSync(filePath)
    const ext = path.extname(filePath).toLowerCase()
    const contentType = MIME[ext] || 'application/octet-stream'
    const range = req.headers.range
    if (range) {
      const [startStr, endStr] = range.replace(/bytes=/, '').split('-')
      const start = Number.parseInt(startStr, 10)
      const end = endStr ? Number.parseInt(endStr, 10) : stat.size - 1
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1,
        'Content-Type': contentType,
      })
      fs.createReadStream(filePath, { start, end }).pipe(res)
    } else {
      res.writeHead(200, {
        'Content-Length': stat.size,
        'Content-Type': contentType,
        'Accept-Ranges': 'bytes',
      })
      fs.createReadStream(filePath).pipe(res)
    }
  }

  return {
    name: 'serve-root-media',
    configureServer(server) {
      server.middlewares.use(handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler)
    },
  }
}

function cleanAssetsOnBuild(): Plugin {
  return {
    name: 'clean-assets-on-build',
    apply: 'build',
    buildStart() {
      const assetsDir = path.resolve(ROOT, 'assets')
      if (fs.existsSync(assetsDir)) {
        fs.rmSync(assetsDir, { recursive: true, force: true })
      }
    },
  }
}

export default defineConfig({
  root: path.resolve(ROOT, 'src'),
  base: './',
  publicDir: false,
  plugins: [react(), tailwindcss(), serveRootMedia(), cleanAssetsOnBuild()],
  resolve: {
    alias: {
      '@': path.resolve(ROOT, 'src'),
    },
  },
  build: {
    outDir: ROOT,
    emptyOutDir: false,
    assetsDir: 'assets',
    sourcemap: false,
  },
})
