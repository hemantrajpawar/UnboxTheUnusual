import { test } from 'node:test';
import assert from 'node:assert/strict';
// Explicit opt-in. Uses a temporary, uniquely named DB; never the app's DB.
test('MongoDB-backed catalogue and enquiry API', { skip: !process.env.TEST_MONGODB_URI }, async () => {
  const { default: mongoose } = await import('mongoose');
  const { default: app } = await import('../src/app.js');
  const { seedCatalogue } = await import('../src/services/seedCatalogue.js');
  const { default: Enquiry } = await import('../src/models/Enquiry.js');
  const { default: Product } = await import('../src/models/Product.js');
  delete process.env.SMTP_HOST;
  let server;
  try {
    await mongoose.connect(process.env.TEST_MONGODB_URI, { dbName: `unbox_test_${process.pid}_${Date.now()}`, serverSelectionTimeoutMS: 10000 });
    await seedCatalogue(); await seedCatalogue();
    assert.equal(await Product.countDocuments(),2);
    await Product.updateOne({ slug:'gobo-projector' }, { startingPrice: 12000 });
    await seedCatalogue(); assert.equal((await Product.findOne({slug:'gobo-projector'})).startingPrice,12000);
    server = app.listen(0,'127.0.0.1'); await new Promise(resolve => server.once('listening',resolve));
    const base = `http://127.0.0.1:${server.address().port}/api`;
    const get = path => fetch(base+path);
    assert.equal((await get('/health')).status,200);
    assert.equal((await (await get('/products')).json()).length,2);
    assert.equal((await (await get('/categories')).json()).length,6);
    assert.equal((await get('/products/solar-mandala-lamp')).status,200);
    assert.equal((await get('/products/missing')).status,404);
    const post = body => fetch(base+'/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    assert.equal((await post({})).status,400);
    assert.equal((await post({name:'Test User',email:'test@example.com',message:'Integration test enquiry',elapsedMs:3000})).status,201);
    assert.equal(await Enquiry.countDocuments(),1);
    assert.equal((await Enquiry.findOne()).emailStatus,'not_configured');
    assert.equal((await get('/enquiries')).status,404);
  } finally { if (server) await new Promise(resolve=>server.close(resolve)); if (mongoose.connection.readyState===1) await mongoose.connection.dropDatabase(); await mongoose.disconnect(); }
});
