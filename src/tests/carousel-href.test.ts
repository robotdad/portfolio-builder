import assert from 'node:assert/strict'
import test from 'node:test'
import { carouselHref } from '../lib/carousel-href'

test('absolute project links use saved slugs on the current host', () => {
  const url = 'https://www.example.org/stage-work/act-one?view=all#design'
  assert.equal(carouselHref(url, 'Stage Work', ''), '/stage-work/act-one?view=all#design')
  assert.equal(carouselHref(url, 'Stage-Work', 'preview'), '/preview/stage-work/act-one?view=all#design')
})

test('relative links retain their path and preview prefix exactly once', () => {
  assert.equal(carouselHref('/pieces/item', 'Display label', ''), '/pieces/item')
  assert.equal(carouselHref('/preview/pieces/item', '', 'preview'), '/preview/pieces/item')
})

test('external destinations stay external, while blank and unsafe links are inert', () => {
  const external = 'https://example.org/news/exhibition'
  assert.equal(carouselHref(external, 'Prints', 'preview'), external)
  for (const link of ['', '   ', 'javascript:alert(1)', 'data:text/plain,test', 'https://']) {
    assert.equal(carouselHref(link, 'Prints', ''), null)
  }
})
