import { saveVendorMemory } from "../memory/vendorMemory";

export async function learnFromHumanFeedback(
  invoice: any,
  approved: boolean
) {
  if (approved) {
    await saveVendorMemory(
      invoice.vendor,
      "example-pattern",
      "example-field"
    );
  }
}
