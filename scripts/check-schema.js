const { PrismaClient } = require('../src/generated/client');
const p = new PrismaClient();
Promise.all([
  p.waybill.findMany({ take: 5 }),
  p.waybillSnapshot.findMany({ take: 5 }),
  p.exceptionTicket.findMany({ take: 3, include: { waybill: true } })
]).then(([waybills, snapshots, tickets]) => {
  console.log("=== Waybill table IDs (V2 mock source):");
  waybills.forEach(w => console.log(" ", w.id, w.receiverStore));
  console.log("\n=== WaybillSnapshot IDs (V3 cached):");
  snapshots.forEach(s => console.log(" ", s.id, s.externalCode, s.receiverStore));
  console.log("\n=== Ticket waybillId references:");
  tickets.forEach(t => console.log(" ticket:", t.id.slice(0,8), "-> waybillId:", t.waybillId, "waybill found:", !!t.waybill));
  return p.$disconnect();
}).catch(e => { console.error(e.message); return p.$disconnect(); });
