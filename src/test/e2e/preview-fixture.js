const { test } = require('@playwright/test')
const { once } = require('node:events')
const { spawn, execFileSync } = require('node:child_process')
const fs = require('node:fs/promises')
const os = require('node:os')
const path = require('node:path')
const { name, version } = require('../../../package.json')

const repo = path.resolve(__dirname, '../../..')

module.exports = test.extend({
  installedCli: [async ({}, use) => {
    const prefix = await fs.mkdtemp(path.join(os.tmpdir(), 'aac-preview-package-'))
    try {
      const archive = path.join(repo, 'target', `${name}-${version}.tgz`)
      execFileSync(process.execPath, [process.env.npm_execpath, 'install', '--offline', '--global',
        '--prefix', prefix, '--no-audit', '--no-fund', archive])
      const windows = process.platform === 'win32'
      const modules = windows ? path.join(prefix, 'node_modules') : path.join(prefix, 'lib', 'node_modules')
      await fs.access(path.join(prefix, windows ? name + '.cmd' : 'bin/' + name))
      await use(path.join(modules, name, 'architecture-cli.js'))
    } finally {
      await fs.rm(prefix, { recursive: true, force: true })
    }
  }, { scope: 'worker' }],

  project: async ({ installedCli }, use) => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'aac-preview-project-'))
    const children = new Set()
    async function put(file, content) {
      const destination = path.join(root, file)
      await fs.mkdir(path.dirname(destination), { recursive: true })
      await fs.writeFile(destination, content)
    }
    async function launch() {
      const processCli = spawn(process.execPath, [installedCli, 'preview'], {
        cwd: root,
        env: { ...process.env, BROWSER: 'none' },
        stdio: ['ignore', 'pipe', 'pipe'],
        windowsHide: true,
      })
      const closed = once(processCli, 'exit')
      children.add(processCli)
      let stdout = '', stderr = ''
      processCli.stderr.on('data', (chunk) => { stderr += chunk })
      const url = await new Promise((resolve, reject) => {
        processCli.stdout.on('data', (chunk) => {
          stdout += chunk
          const match = /http:\/\/127\.0\.0\.1:\d+\/\r?\n/.exec(stdout)
          if (match) resolve(match[0].trim())
        })
        closed.then(([code]) => reject(Error(`Le CLI a quitté avec le code ${code}. ${stderr}`)), reject)
      })
      return {
        url,
        async stop() {
          processCli.kill('SIGINT')
          const result = await closed
          children.delete(processCli)
          return result
        },
      }
    }
    try {
      await use({ root, repo, put, launch })
    } finally {
      await Promise.all([...children].map(async (child) => {
        if (child.exitCode !== null || child.signalCode !== null) return
        const closed = once(child, 'exit')
        child.kill()
        await closed
      }))
      await fs.rm(root, { recursive: true, force: true })
    }
  },
})
