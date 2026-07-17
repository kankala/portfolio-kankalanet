import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { App } from '../src/App'

const filePath = resolve('dist', 'index.html')
const html = await readFile(filePath, 'utf8')
const body = renderToString(<App />)
const prerendered = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`)

if (prerendered === html) throw new Error('Root element was not found in dist/index.html')

await writeFile(filePath, prerendered)
