const base = process.env.BASE || `http://localhost:${process.env.PORT||5173}`;
async function run(){
  try{
    const r = await fetch(base + '/');
    if (!r.ok) throw new Error('frontend root returned ' + r.status);
    console.log('frontend root OK');
    console.log('SMOKE TESTS PASSED');
    process.exit(0);
  }catch(err){
    console.error('SMOKE FAILED:', err.message || err);
    process.exit(1);
  }
}
run();
