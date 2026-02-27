// POST /api/orders/sync
// Syncs order from CheckoutChamp; may be called multiple times per order.
// Body: { orderId, payload } or { orderId, payload, idempotencyKey }
function syncOrder(body, ctx) {
  const { orderId, payload, idempotencyKey } = body;

  if(!orderId ) {
    return { status: 400, error: "Invalid orderId in request"}
  }
  
  if (idempotencyKey && ctx.store.idempotencyKeys.has(idempotencyKey)) {
    const originalOrderId = ctx.store.idempotencyKeys.get(idempotencyKey);
    return { status: 200, data: ctx.store.orders.get(originalOrderId) };
  }

  const existing = ctx.store.orders.get(orderId);

  if (existing) {

    if (idempotencyKey) ctx.store.idempotencyKeys.set(idempotencyKey, orderId);

    return { status: 200, data: existing };
  }

  const order = { id: orderId, ...payload, syncedAt: new Date().toISOString() };
  ctx.store.orders.set(orderId, order);
  ctx.warehouseCalls.push(order);

  if (idempotencyKey) {
    ctx.store.idempotencyKeys.set(idempotencyKey, orderId);
  }

  return { status: 201, data: order };
}

module.exports = { syncOrder };