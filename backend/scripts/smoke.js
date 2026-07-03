const base = process.env.BASE || `http://localhost:${process.env.PORT||4001}`;
const admin = { email: 'admin@example.com', password: 'Admin@123' };
async function run(){
  try{
    const login = await fetch(base + '/api/auth/login', { method: 'POST', headers: {'content-type':'application/json'}, body: JSON.stringify(admin) });
    if (!login.ok) throw new Error('login failed');
    const data = await login.json();
    const token = data.token;
    console.log('login OK');

    const endpoints = ['/api/problems','/api/quiz','/api/admin/users'];
    for (const ep of endpoints){
      const r = await fetch(base + ep, { headers: { Authorization: `Bearer ${token}` } });
      if (!r.ok) throw new Error(ep + ' returned ' + r.status);
      console.log(ep + ' OK');
    }
    console.log('SMOKE TESTS PASSED');
    process.exit(0);
  }catch(err){
    console.error('SMOKE FAILED:', err.message || err);
    process.exit(1);
  }
}
run();
