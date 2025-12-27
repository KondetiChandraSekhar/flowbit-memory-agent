import { recallMemory } from "./engine/recall";
import { applyMemory } from "./engine/apply";
import { decideAction } from "./engine/decide";
import { learnFromHumanFeedback } from "./engine/learn";

async function runDemo() {
  const invoice = {
    invoiceId: "INV-001",
    vendor: "Supplier GmbH",
    rawText: "Leistungsdatum: 12-01-2025",
    fields: {}
  };

  const auditTrail: any[] = [];

  const memory = await recallMemory(invoice);
  auditTrail.push({
    step: "recall",
    timestamp: new Date().toISOString(),
    details: "Fetched vendor memory"
  });

  const applied = applyMemory(invoice, memory);
  auditTrail.push({
    step: "apply",
    timestamp: new Date().toISOString(),
    details: "Applied memory rules"
  });

  const decision = decideAction(0.7);
  auditTrail.push({
    step: "decide",
    timestamp: new Date().toISOString(),
    details: decision.decision
  });

  if (decision.requiresHumanReview) {
    await learnFromHumanFeedback(invoice, true);
    auditTrail.push({
      step: "learn",
      timestamp: new Date().toISOString(),
      details: "Learned from human feedback"
    });
  }

  console.log(
    JSON.stringify(
      {
        normalizedInvoice: applied.normalizedInvoice,
        proposedCorrections: applied.proposedCorrections,
        requiresHumanReview: decision.requiresHumanReview,
        reasoning: "Used past vendor memory",
        confidenceScore: 0.7,
        memoryUpdates: [],
        auditTrail
      },
      null,
      2
    )
  );
}

runDemo();
