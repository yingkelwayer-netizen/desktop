'use strict'
// Windows GitHub Desktop 4.0.1. Node built-ins only. No network access.
const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')
const { Script } = require('node:vm')
const { execFileSync } = require('node:child_process')
const patch = require('./zh-CN.json')
const hash = s => createHash('sha256').update(s).digest('hex')
function check(ok, message) { if (!ok) throw Error(message) }

function run(root, backup, mode) {
  check(['install', 'restore', 'check'].includes(mode), '请选择 install、restore 或 check')
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
  check(pkg.productName === 'GitHub Desktop' && pkg.version === '4.0.1', '软件或版本不符，已停止')
  const plan = []
  for (const name of ['main', 'renderer', 'crash']) {
    const {original, translated, changes} = patch[name]
    const file = path.join(root, name + '.js')
    const bak = path.join(backup, name + '.js')
    const before = fs.readFileSync(file)
    const state = hash(before)
    check(state === original || state === translated, name + ' 文件不匹配，未覆盖')
    const en = state === original ? before : fs.readFileSync(bak)
    check(hash(en) === original, name + ' 备份损坏')
    if (fs.existsSync(bak)) check(hash(fs.readFileSync(bak)) === original, '旧备份不匹配')
    const source = en.toString('utf8')
    let pos = 0, zh = ''
    for (const [start, end, text] of changes) {
      check(start >= pos && start < end && end <= source.length, '补丁位置无效')
      zh += source.slice(pos, start) + text
      pos = end
    }
    zh += source.slice(pos)
    check(hash(zh) === translated, '补丁校验失败')
    new Script(zh, {filename:name + '.js'})
    console.log(name, changes.length, state === original ? '英文' : '中文')
    const after = mode === 'restore' ? en : Buffer.from(zh)
    if (mode !== 'check' && hash(after) !== state) plan.push({file, bak, en, before, after})
  }
  if (!plan.length) return
  fs.mkdirSync(backup, {recursive:true})
  const written = []
  try {
    for (const {bak, en} of plan) {
      if (!fs.existsSync(bak)) fs.writeFileSync(bak, en, {flag:'wx'})
      check(hash(fs.readFileSync(bak)) === hash(en), '备份校验失败')
    }
    for (const item of plan) {
      const {file, before, after} = item
      check(hash(fs.readFileSync(file)) === hash(before), '文件已变动')
      written.push(item)
      fs.writeFileSync(file, after)
      check(hash(fs.readFileSync(file)) === hash(after), '写入校验失败')
    }
  } catch (e) {
    for (const {file, before} of written.reverse()) fs.writeFileSync(file, before)
    throw e
  }
  console.log('操作完成。原版备份位于', backup)
}
module.exports = run
if (require.main === module) {
  try {
    const mode = process.argv[2] || 'check'
    if (mode !== 'check') {
      const tasks = execFileSync(path.join(process.env.SystemRoot,'System32','tasklist.exe'),
        ['/FI','IMAGENAME eq GitHubDesktop.exe','/NH'], {windowsHide:true}).toString()
      check(!/GitHubDesktop\.exe/i.test(tasks), '请先退出 GitHub Desktop')
    }
    run(path.join(process.env.LOCALAPPDATA,'GitHubDesktop','app-4.0.1','resources','app'),
      path.join(process.env.LOCALAPPDATA,'DesktopZhBackup','4.0.1'), mode)
  } catch (e) { console.error(e.message); process.exitCode = 1 }
}
