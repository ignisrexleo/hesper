import {test} from 'node:test';import assert from 'node:assert/strict';import {recommendModule} from '../src/ordering.ts';
const a={id:'drowning'},b={id:'cpr-baby'},c={id:'cpr-adult'};
test('local questionnaire changes module order without changing module data',()=>{const stages=[a,b];assert.equal(recommendModule(stages,{places:['On or near water'],around:[]},a),a);assert.equal(recommendModule(stages,{places:[],around:['Babies']},a),b);assert.deepEqual(stages,[a,b]);});
test('initial adult CPR retains clinical teaching priority',()=>assert.equal(recommendModule([a,b,c],{places:[],around:['Babies']},a),c));
