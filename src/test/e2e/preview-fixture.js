const { test } = require('@playwright/test')
const { once } = require('node:events')
const { spawn, execFileSync } = require('node:child_process')
const fs = require('node:fs/promises')
const os = require('node:os')
const path = require('node:path')
const { unzipSync } = require('fflate')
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

  skillCli: [async ({}, use) => {
    const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'aac-preview-skill-'))
    try {
      const skill = 'architecture-archimate'
      const source = path.join('target', 'skills', skill)
      await fs.cp(path.join(repo, source), path.join(temp, source), { recursive: true })
      execFileSync(process.execPath, [path.join(repo, 'src/build/package-skill.js')], { cwd: temp })
      const tag = 'v' + version
      const archive = path.join(temp, 'target', 'releases', tag, `architecture-as-code-skill-plugin-codex-${tag}.zip`)
      const root = path.join(temp, 'installé')
      for (const [file, bytes] of Object.entries(unzipSync(await fs.readFile(archive)))) {
        const destination = path.join(root, file)
        await fs.mkdir(path.dirname(destination), { recursive: true })
        await fs.writeFile(destination, bytes)
      }
      await use(path.join(root, 'skills', skill, 'scripts', 'architecture-cli.js'))
    } finally {
      await fs.rm(temp, { recursive: true, force: true })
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
    async function launch(cli = installedCli) {
      const processCli = spawn(process.execPath, [cli, 'preview'], {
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
