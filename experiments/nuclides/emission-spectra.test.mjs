import test from 'node:test';
import assert from 'node:assert/strict';
import { schemaId, lines, transitions, sources, selectLines, lookup } from './emission-spectra-data.mjs';
test('all model rows have explicit isotope, medium, units, type and source',()=>{
  assert.equal(lines.length,8);
  assert.equal(new Set(lines.map(x=>x.id)).size,8);
  for(const x of lines) {
    assert.equal(x.schema,schemaId); assert.equal(x.atomicNumber,1); assert.equal(x.ionCharge,0);
    assert.ok([1,2].includes(x.massNumber)); assert.equal(x.unit,'nm'); assert.ok(sources[x.source]);
    assert.equal(x.kind,'model'); assert.equal(x.source,'codata'); assert.ok(x.wavelengthNm>0 && x.upper>x.lower);
    assert.ok(x.uncertaintyNm===null || x.uncertaintyNm>0); assert.equal(x.synthetic,false);
  }
});
test('all four vacuum model transitions separate isotope positions',()=>{
  for(const [transitionId] of transitions) {
    const [h,d] = selectLines({transitionId,medium:'vacuum'});
    assert.ok(d.wavelengthNm<h.wavelengthNm);
    assert.deepEqual(selectLines({transitionId,medium:'vacuum',massNumber:2}),[d]);
  }
  assert.equal(selectLines({transitionId:'balmer-beta',massNumber:1})[0].displayValue,'486.274');
});
test('no measured, Ritz, or air rows are distributed',()=>{
  assert.deepEqual(selectLines({medium:'air'}),[]);
  assert.equal(selectLines({transitionId:'balmer-alpha',massNumber:2})[0].displayValue,'656.291');
});
test('synthetic reverse-lookup fixture covers candidates, no-match and incompatible media',()=>{
  const fixture=[{id:'a',medium:'air',wavelengthNm:500},{id:'b',medium:'air',wavelengthNm:500.01},{id:'c',medium:'vacuum',wavelengthNm:500}];
  assert.deepEqual(lookup({medium:'air',wavelengthNm:500,toleranceNm:.02},fixture).map(x=>x.id),['a','b']);
  assert.deepEqual(lookup({medium:'vacuum',wavelengthNm:500,toleranceNm:.02},fixture).map(x=>x.id),['c']);
  assert.deepEqual(lookup({medium:'air',wavelengthNm:505,toleranceNm:.02},fixture),[]);
});
