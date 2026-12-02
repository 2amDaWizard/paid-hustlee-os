import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {onAccent, normalizedAppearance, DEFAULT_APPEARANCE, colorRgb, isHexColor} from '../src/appearance.ts'

test('safe fallback when saved preferences are missing or invalid',()=>{
  assert.deepEqual(normalizedAppearance(null), DEFAULT_APPEARANCE)
  assert.deepEqual(normalizedAppearance({mode:'sunset',accent:'url(javascript:evil)'}),DEFAULT_APPEARANCE)
})
test('saved dark, system and custom color preferences validate',()=>{
  assert.deepEqual(normalizedAppearance({mode:'dark',accent:'#AABBCC'}),{mode:'dark',accent:'#aabbcc'})
  assert.equal(normalizedAppearance({mode:'system',accent:'#123456'}).mode,'system')
  assert.equal(isHexColor('#fff'),false)
  assert.equal(isHexColor('#123456'),true)
})
test('foreground contrast adapts for light and dark accents',()=>{
  assert.equal(onAccent('#ffffff'),'#171717')
  assert.equal(onAccent('#000000'),'#ffffff')
  assert.equal(colorRgb('#336699'),'51, 102, 153')
})
test('preview visual values never modify Supabase business records',()=>{
  const appearance=readFileSync(new URL('../src/useAppearance.ts', import.meta.url),'utf8')
  assert.match(appearance,/localStorage\.setItem\(APPEARANCE_STORAGE_KEY/)
  assert.doesNotMatch(appearance,/(supabase|setWorkspace|\.from\()/i)
})
test('design tokens and reduced-motion escape are available',()=>{
  const styles=readFileSync(new URL('../src/cleanos-v5.css', import.meta.url),'utf8')
  assert.match(styles,/data-os-theme="dark"/)
  assert.match(styles,/--os-accent/)
  assert.match(styles,/@media \(prefers-reduced-motion:reduce\)/)
})
