export function toBuyer(purchase) {
  return {
    name: purchase.name,
    email: purchase.email,
    items: purchase.product,
  };
}

export function toInvoice(purchase) {
  return {
    id: purchase.id,
    product: purchase.product,
    email: purchase.email,
    date: new Date(purchase.date).toString(),
    status: purchase.status,
  };
}
