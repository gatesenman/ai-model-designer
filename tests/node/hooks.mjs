import { statSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

function isFile(p) {
  try { return statSync(p).isFile() } catch { return false }
}
function locate(base) {
  for (const cand of [base, base + '.ts', base + '.tsx', path.join(base, 'index.ts')]) {
    if (isFile(cand)) return cand
  }
  return null
}

export async function resolve(specifier, context, next) {
  if (specifier === 'nanoid') {
    return { url: pathToFileURL(path.join(root, 'tests/node/nanoid-stub.mjs')).href, shortCircuit: true }
  }
  let base = null
  if (specifier.startsWith('@shared/')) base = path.join(root, 'src/shared', specifier.slice(8))
  else if (specifier.startsWith('@renderer/')) base = path.join(root, 'src/renderer/src', specifier.slice(10))
  else if ((specifier.startsWith('./') || specifier.startsWith('../')) && context.parentURL?.startsWith('file:')) {
    base = path.resolve(path.dirname(fileURLToPath(context.parentURL)), specifier)
  }
  const file = base && locate(base)
  if (file) return { url: pathToFileURL(file).href, shortCircuit: true }
  return next(specifier, context)
}
