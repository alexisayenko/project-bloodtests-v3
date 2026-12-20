// Fails on a high or critical advisory in production dependencies that baseline.json does not list.
// `node .github/audit/check.mjs --write-baseline` records the current ones.
import { execSync } from 'node:child_process'
import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs'

const PROJECTS = ['web']
const SEVERE = new Set(['high', 'critical'])
const root = new URL('../../', import.meta.url)
const baselineFile = new URL('baseline.json', import.meta.url)

function audit(project) {
  let output
  try {
    output = execSync('npm audit --omit=dev --package-lock-only --json', {
      cwd: new URL(`${project}/`, root),
      encoding: 'utf8',
      maxBuffer: 32 * 1024 * 1024,
    })
  } catch (error) {
    // npm exits non-zero when it finds anything.
    output = error.stdout
  }
  const report = JSON.parse(output)
  if (!report.vulnerabilities) throw new Error(`${project}: npm audit gave no report: ${output.slice(0, 500)}`)
  const found = new Map()
  for (const entry of Object.values(report.vulnerabilities)) {
    for (const via of entry.via) {
      if (typeof via === 'string' || !SEVERE.has(via.severity)) continue
      const id = via.url.split('/').pop()
      found.set(id, `${via.severity} ${via.name} ${id}: ${via.title}`)
    }
  }
  return found
}

const writing = process.argv.includes('--write-baseline')
const baseline = existsSync(baselineFile) ? JSON.parse(readFileSync(baselineFile, 'utf8')) : {}
const next = {}
const summary = []
let fresh = 0

for (const project of PROJECTS) {
  const found = audit(project)
  const known = new Set(baseline[project] ?? [])
  next[project] = [...found.keys()].sort((a, b) => a.localeCompare(b))
  summary.push(`### ${project}: ${found.size} high or critical advisories`)
  for (const [id, line] of found) {
    const isNew = !known.has(id)
    if (isNew) fresh++
    summary.push(`- ${isNew ? '**new** ' : 'baseline '}${line}`)
    if (isNew && !writing) console.log(`::error::${project}: ${line}`)
  }
  const gone = [...known].filter((id) => !found.has(id))
  if (gone.length) summary.push(`Fixed, remove from the baseline: ${gone.join(', ')}`)
  const kept = [...found.keys()].filter((id) => known.has(id)).length
  if (kept && !writing) console.log(`::warning::${project}: ${kept} known high or critical advisories are still open.`)
}

console.log(summary.join('\n'))
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${summary.join('\n')}\n`)

if (writing) writeFileSync(baselineFile, `${JSON.stringify(next, null, 2)}\n`)
else if (fresh) process.exit(1)
