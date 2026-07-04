const { PrismaClient } = require('../src/generated/client');
const p = new PrismaClient();
p.waybill.findMany({ take: 10 })
  .then(r => {
    console.log("Waybill IDs:", r.map(w => w.id));
    console.log("Total:", r.length);
    return p.$disconnect();
  })
  .catch(e => {
    console.error("Error:", e.message);
    return p.$disconnect();
  });
