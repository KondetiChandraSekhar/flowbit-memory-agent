import { getVendorMemory } from "../memory/vendorMemory";

export async function recallMemory(invoice: any) {
  const vendorMemory = await getVendorMemory(invoice.vendor);

  return {
    vendorMemory
  };
}
