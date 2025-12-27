export function decideAction(confidenceScore: number) {
  if (confidenceScore >= 0.75) {
    return {
      requiresHumanReview: false,
      decision: "auto-accepted"
    };
  }

  return {
    requiresHumanReview: true,
    decision: "needs-human-review"
  };
}
