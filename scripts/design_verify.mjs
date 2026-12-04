#!/usr/bin/env node
/**
 * Byte-exact check of a file written to the design project against the local
 * file it was written from (plans `designsync`, `designmove`).
 *
 * The design project is a Claude artifact since 2026-12-04
 * (https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd, files under project/).
 * After publish_files, read the written files back with the artifact tools'
 * read_file (`paths`, which saves each file whole to disk, unwrapped) and compare:
 *
 *   npm run design:verify -- --file <local file> --remote <file read_file saved>
 *                            [--sha <sha256 list_files gives>] [--path <project path>]
 *
 * read_file returns the stored bytes with nothing injected, so HTML, CSS,
 * images and fonts are all compared exactly. --sha is a second, independent
 * check: list_files's sha256 is the hash of the stored bytes, and it must equal
 * the local file's.
 *
 * Exit 0 the bytes match · 1 they differ (prints the first differing offset
 * with a little context) or the sha256 differs · 2 bad usage or a read failed.
 */
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { basename } from 'node:path'

const args = process.argv.slice(2)
const val = (f) => { const i = args.indexOf(f); return i === -1 ? null : args[i + 1] }
const file = val('--file')
const remoteFile = val('--remote')
const want = val('--sha')
const label = val('--path') || (file ? basename(file) : '')
if (!file || !remoteFile || (want !== null && !/^[0-9a-f]{64}$/i.test(want))) {
  console.error('usage: design_verify.mjs --file <local file> --remote <file read_file saved> [--sha <sha256>] [--path <project path>]')
  process.exit(2)
}

const read = (f, what) => {
  try { return readFileSync(f) } catch (e) { console.error(`✗ ${label}: cannot read the ${what} file (${e.message})`); process.exit(2) }
}
const local = read(file, 'local')
const remote = read(remoteFile, 'remote')

const sha = (b) => createHash('sha256').update(b).digest('hex')
const shaLocal = sha(local)
if (want && want.toLowerCase() !== shaLocal) {
  console.error(`✗ ${label}: the listed sha256 ${want.toLowerCase()} is not the local file's ${shaLocal}`)
  process.exit(1)
}
if (local.equals(remote)) {
  console.log(`✓ ${label}: ${local.length} bytes match · sha256 ${shaLocal}${want ? ' · listed sha256 matches' : ''}`)
  process.exit(0)
}
let at = 0
while (at < local.length && at < remote.length && local[at] === remote[at]) at++
const show = (b) => JSON.stringify(b.subarray(Math.max(0, at - 40), at + 40).toString('utf8'))
console.error(`✗ ${label}: bytes differ — local ${local.length} B (sha256 ${shaLocal}), remote ${remote.length} B (sha256 ${sha(remote)})`)
console.error(`  first difference at byte ${at}`)
console.error(`  local : ${show(local)}`)
console.error(`  remote: ${show(remote)}`)
process.exit(1)
