const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(code);
function extract(start,end){return code.slice(code.indexOf(start),code.indexOf(end,code.indexOf(start)));}
const ctx=vm.createContext({});
vm.runInContext(extract('function displayLoad','function createSetRow')+extract('function parseWorkoutText','$(\'previewImport\').onclick'),ctx);
const parse=s=>JSON.parse(JSON.stringify(ctx.parseWorkoutText(s)));
let passed=0;
function test(name,fn){try{fn();passed++;console.log('PASS',name)}catch(e){console.error('FAIL',name,e.message);process.exitCode=1;}}
const sets=s=>{const r=parse(s);assert.deepEqual(r.invalid,[]);assert.equal(r.items.length,1);return r.items[0].setDetails}
test('weighted timed exact example',()=>{assert.deepEqual(sets("Farmer's Carry: 40 lb x 30 sec, 50 lb x 30 sec"),[{measure:'sec',quantity:30,load:'40 LB',done:false},{measure:'sec',quantity:30,load:'50 LB',done:false}])});
test('plank exact example',()=>{assert.deepEqual(sets('Plank: 30 sec, 45 sec').map(x=>[x.measure,x.quantity]),[['sec',30],['sec',45]])});
test('mixed minutes and seconds',()=>{assert.deepEqual(sets('Wall Sit: 1 min, 45 seconds').map(x=>[x.measure,x.quantity]),[['min',1],['sec',45]])});
test('distance repeated',()=>{assert.equal(sets('Walking: 3 x 100 m').length,3);assert.equal(sets('Walking: 3 x 100 m')[0].measure,'m')});
test('distance decimals',()=>assert.equal(sets('Walk: 0.5 mi')[0].quantity,.5));
test('weighted distance',()=>assert.equal(sets('Carry: 40 lb x 30 yards')[0].measure,'yd'));
test('per side',()=>{assert.equal(sets('Lunge: 3 x 12 reps per side').length,3);assert.equal(sets('Lunge: 3 x 12 reps per side')[0].measure,'reps/side')});
test('weighted per side',()=>assert.equal(sets('Row: 40 lb x 12 each arm')[0].quantity,12));
test('legacy weighted sets',()=>assert.deepEqual(sets('Lat Pulldown: 90 lb x 15, 105 lb x 12').map(x=>[x.load,x.reps]),[['90 LB',15],['105 LB',12]]));
test('legacy count',()=>assert.equal(sets('Hammer Curl: 3x12').length,3));
test('legacy repetitions wording',()=>assert.equal(sets('Hammer Curl: 3x12 repetitions').length,3));
test('legacy labeled block',()=>assert.equal(sets('Bench Press\nSets: 3\nReps: 12\nWeight: 50 lb').length,3));
test('kg conversion',()=>assert.equal(sets('Row: 10 kg x 12')[0].load,'22 LB'));
test('invalid timed input flagged, not reps',()=>{const r=parse('Plank: 0 sec');assert.equal(r.items.length,0);assert.ok(r.invalid.length)});
test('invalid partial timed pair flagged',()=>{const r=parse('Carry: 40 lb x 30 sec, 60 lb x banana');assert.equal(r.items.length,0);assert.ok(r.invalid.length)});
test('mixed workout',()=>{const r=parse('Leg Press: 90 lb x 15, 110 lb x 12, 130 lb x 10\nFarmer’s Carry: 40 lb x 30 sec, 50 lb x 30 sec\nPlank: 30 sec, 45 sec\nLying Leg Raise: 2x15');assert.equal(r.invalid.length,0);assert.equal(r.items.length,4);assert.equal(r.items.flatMap(x=>x.setDetails).length,9)});
test('format old record unchanged',()=>assert.equal(ctx.setSummary({reps:12,load:40}),'40 LB × 12 reps'));
test('format measured record',()=>assert.equal(ctx.setSummary({measure:'sec',quantity:30,load:'40 LB'}),'40 LB × 30 sec'));
test('measured edits and add set',()=>{assert.equal(ctx.validSetMetric({measure:'sec',quantity:30}),true);assert.equal(ctx.validSetMetric({measure:'sec',quantity:0}),false);assert.equal(ctx.nextSet({measure:'min',quantity:1}).measure,'min');assert.equal(ctx.nextSet({reps:12}).reps,12)});
test('mixed measures within one exercise',()=>{const z=sets('Carry: 40 lb x 30 sec, 50 lb x 12 reps');assert.equal(z[0].measure,'sec');assert.equal(z[1].reps,12)});
test('negative duration rejected',()=>{const r=parse('Plank: -30 sec');assert.equal(r.items.length,0);assert.ok(r.invalid.length)});
test('preserve prior workout JSON',()=>{const old={reps:15,load:'90 LB',done:true};const before=JSON.stringify(old);ctx.setSummary(old);ctx.nextSet(old);assert.equal(JSON.stringify(old),before)});
console.log(passed+' tests passed');
