import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const tokenSource = readFileSync(resolve(root, 'src/styles/tokens.css'), 'utf8')
const tokens = new Map(
  [...tokenSource.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => [
    name,
    value.trim(),
  ]),
)

const pairs = [
  ...['canvas', 'band', 'card', 'card-raised'].flatMap((surface) => [
    ['text-primary', `bg-${surface}`],
    ['text-secondary', `bg-${surface}`],
    ['text-tertiary', `bg-${surface}`],
    ['text-muted', `bg-${surface}`],
    ['text-subtle', `bg-${surface}`],
    ['text-brand', `bg-${surface}`],
  ]),
  ['text-on-brand', 'bg-brand'],
  ['text-on-brand', 'color-primary-400'],
  ['text-on-brand', 'color-primary-600'],
  ['text-on-inverse', 'bg-inverse'],
]

function tokenColor(name, stack = []) {
  const variable = name.startsWith('--') ? name : `--${name}`
  if (stack.includes(variable)) {
    throw new Error(`Circular token reference: ${[...stack, variable].join(' -> ')}`)
  }

  const value = tokens.get(variable)
  if (!value) {
    throw new Error(`Missing color token ${variable}`)
  }

  const reference = value.match(/^var\((--[\w-]+)\)$/)
  return reference ? tokenColor(reference[1], [...stack, variable]) : parseColor(value)
}

function parseColor(value) {
  const hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)
  if (hex) {
    const digits = hex[1].length === 3
      ? [...hex[1]].map((digit) => digit + digit).join('')
      : hex[1]
    return {
      red: Number.parseInt(digits.slice(0, 2), 16),
      green: Number.parseInt(digits.slice(2, 4), 16),
      blue: Number.parseInt(digits.slice(4, 6), 16),
      alpha: 1,
    }
  }

  const rgb = value.match(
    /^rgb\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*\/\s*([\d.]+)%?)?\s*\)$/i,
  )
  if (rgb) {
    const alpha = rgb[4] === undefined
      ? 1
      : Number(rgb[4]) / (value.includes('%') ? 100 : 1)
    return {
      red: Number(rgb[1]),
      green: Number(rgb[2]),
      blue: Number(rgb[3]),
      alpha,
    }
  }

  throw new Error(`Unsupported color token value: ${value}`)
}

function composite(foreground, background) {
  const alpha = foreground.alpha + background.alpha * (1 - foreground.alpha)
  return {
    red: (foreground.red * foreground.alpha + background.red * background.alpha * (1 - foreground.alpha)) / alpha,
    green: (foreground.green * foreground.alpha + background.green * background.alpha * (1 - foreground.alpha)) / alpha,
    blue: (foreground.blue * foreground.alpha + background.blue * background.alpha * (1 - foreground.alpha)) / alpha,
    alpha,
  }
}

function luminance(color) {
  const channels = [color.red, color.green, color.blue].map((channel) => {
    const normalized = channel / 255
    return normalized <= 0.04045
      ? normalized / 12.92
      : ((normalized + 0.055) / 1.055) ** 2.4
  })
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
}

let failed = false
for (const [foregroundName, backgroundName] of pairs) {
  const background = tokenColor(backgroundName)
  const foreground = composite(tokenColor(foregroundName), background)
  const light = Math.max(luminance(foreground), luminance(background))
  const dark = Math.min(luminance(foreground), luminance(background))
  const ratio = (light + 0.05) / (dark + 0.05)
  const passed = ratio >= 4.5
  failed ||= !passed
  console.log(
    `${passed ? 'PASS' : 'FAIL'} ${foregroundName} on ${backgroundName}: ${ratio.toFixed(2)}:1`,
  )
}

if (failed) {
  process.exitCode = 1
}
