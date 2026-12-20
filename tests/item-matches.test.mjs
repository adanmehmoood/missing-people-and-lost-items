import {test} from 'node:test';
import assert from 'node:assert/strict';
import {possibleItemMatches} from '../src/lib/item-matches.ts';
const item={id:'lost',kind:'lost_item',city:'Lahore',category:'Keys',occurred_on:'2026-12-01',is_demo:false,title:'Keys'};
test('matches only opposite item reports, same city/category and compatible data environment',()=>{
 const found={...item,id:'found',kind:'found_item'};
 const candidates=[found,{...found,id:'city',city:'Karachi'},{...found,id:'category',category:'Bags'},{...found,id:'old',occurred_on:'2026-10-01'},{...found,id:'fixture',is_demo:true},{...found,id:'person',kind:'missing_person'},item];
 assert.deepEqual(possibleItemMatches(item,candidates).map(c=>c.id),['found']);assert.deepEqual(possibleItemMatches({...item,kind:'missing_person'},candidates),[]);
});
test('date boundaries and normalization do not depend on titles or private ownership proof',()=>{
 const found={...item,id:'found',kind:'found_item',city:' lahore ',category:'keys',occurred_on:'2026-12-31',title:'Different public title'};
 assert.equal(possibleItemMatches(item,[found]).length,1);assert.equal(possibleItemMatches(item,[{...found,occurred_on:'2027-01-01'}]).length,0);
});
