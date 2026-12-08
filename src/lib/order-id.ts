let serial = 4821;

export function nextOrderId() {
  serial += 1;
  return `IND-${serial}`;
}
