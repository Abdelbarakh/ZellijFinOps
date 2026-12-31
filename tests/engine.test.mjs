import test from 'node:test';import assert from 'node:assert/strict';import {parse,normalize,analyze} from '../src/engine.mjs';
const row={date:'2026-01-01',provider:'AWS',service:'EC2',resource:'a',cost:50,currency:'USD',utilization:5};
test('quoted CSV and credit',()=>{let r=parse('date,provider,service,resource,cost,currency,utilization\n2026-01-01,AWS,"EC2, compute",a,-5,USD,4');assert.equal(r[0].service,'EC2, compute');assert.equal(analyze(r).total,-5)});
test('reject mixed currencies and invalid dates',()=>{assert.throws(()=>normalize([row,{...row,currency:'EUR'}]));assert.throws(()=>normalize([{...row,date:'2026-02-31'}]))});
test('monthly forecast and variance',()=>{let a=analyze(normalize([row,{...row,date:'2026-02-01',cost:100}]),75);assert.equal(a.total,150);assert.equal(a.forecast,75);assert.equal(a.budgetDelta,25);assert.equal(a.opportunities.length,1)});
test('missing telemetry prevents idle flag',()=>assert.equal(analyze(normalize([row,{...row,utilization:null}])).opportunities.length,0));
test('empty no forecast',()=>assert.equal(analyze([]).forecast,null));
