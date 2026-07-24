import { describe, expect, it } from 'vitest'
import { cases } from './data'
describe('case evidence',()=>{
  it('has unique IDs and valid source links',()=>{
    expect(new Set(cases.map(c=>c.id)).size).toBe(cases.length)
    expect(cases.every(c=>c.sources.length>0 && c.sources.every(s=>s.url.startsWith('https://')))).toBe(true)
  })
  it('keeps profiles chronological',()=>{
    expect(cases.map(c=>c.date)).toEqual([...cases.map(c=>c.date)].sort())
  })
})
