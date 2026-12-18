/**
 * Patch @payloadcms/next RootLayout so <body> also gets suppressHydrationWarning.
 *
 * Payload 3.91 applies `admin.suppressHydrationWarning` only to <html>. Browser
 * extensions (Grammarly, LanguageTool, etc.) inject attributes into <body>
 * before React hydrates the admin panel, which triggers a false-positive
 * hydration error overlay in Next.js dev mode. React only honours
 * suppressHydrationWarning on the element that owns the mismatched attributes,
 * so <body> needs it as well.
 *
 * Runs automatically via `npm run postinstall`; safe to run repeatedly.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const backendRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const target = path.join(
  backendRoot,
  'node_modules',
  '@payloadcms',
  'next',
  'dist',
  'layouts',
  'Root',
  'index.js',
)

if (!fs.existsSync(target)) {
  console.log('[patch-payload-root-layout] @payloadcms/next is not installed; skipping.')
  process.exit(0)
}

const source = fs.readFileSync(target, 'utf8')
const marker = '/*#__PURE__*/_jsxs("body", {'
const bodyStart = source.indexOf(marker)

if (bodyStart === -1) {
  console.error(
    '[patch-payload-root-layout] Could not locate RootLayout <body> in @payloadcms/next. ' +
      'Update scripts/patch-payload-root-layout.mjs for the installed Payload version.',
  )
  process.exit(1)
}

const bodySnippet = source.slice(bodyStart, bodyStart + 240)
if (bodySnippet.includes('suppressHydrationWarning')) {
  console.log('[patch-payload-root-layout] RootLayout <body> is already patched.')
  process.exit(0)
}

const patched = source.replace(marker, `${marker}\n      suppressHydrationWarning: true,`)
fs.writeFileSync(target, patched, 'utf8')
console.log('[patch-payload-root-layout] Patched RootLayout <body> with suppressHydrationWarning.')
