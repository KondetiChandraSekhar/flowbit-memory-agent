export function applyMemory(invoice: any, memory: any) {
  const normalizedInvoice = { ...invoice };
  const proposedCorrections: string[] = [];

  if (memory.vendorMemory) {
    memory.vendorMemory.forEach((m: any) => {
      if (invoice.rawText.includes(m.pattern)) {
        normalizedInvoice[m.normalizedField] = "auto-filled";
        proposedCorrections.push(
          `Applied vendor memory for ${m.normalizedField}`
        );
      }
    });
  }

  return {
    normalizedInvoice,
    proposedCorrections
  };
}
