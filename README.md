# AI Agent Memory Layer for Invoice Processing

## Overview
This project implements an AI agent memory layer that improves invoice processing over time by learning from past human corrections and decisions.  
The system remembers vendor-specific patterns and applies them intelligently to future invoices.

---

## Technologies
- Node.js
- TypeScript
- SQLite
- VS Code

---

## Project Architecture
The system follows a four-step intelligent processing pipeline:

1. Recall  
   Retrieves relevant memory from previous invoices (vendor memory, corrections, decisions).

2. Apply  
   Applies learned patterns to normalize invoice data and suggest corrections.

3. Decide  
   Determines whether the invoice can be auto-accepted or requires human review based on confidence.

4. Learn  
   Updates memory based on human feedback to improve future processing.

---

## Memory Types Implemented
- Vendor Memory  
  Stores vendor-specific invoice patterns and field mappings.

- Correction Memory  
  Stores repeated correction behavior for common issues.

- Resolution Memory  
  Tracks human approvals and rejections to improve decision confidence.

---

## Learning Mechanism
When a human approves or corrects an invoice, the system stores this information in memory.  
Future invoices from the same vendor are processed more accurately using stored patterns.

---

## How to Run the Project
Open the project folder in VS Code and run the following command in the terminal:

```bash
npx ts-node src/index.ts
```

---

## Output
The system outputs:
- Normalized invoice data
- Proposed corrections
- Confidence score
- Human review requirement
- Detailed audit trail showing recall, apply, decide, and learn steps



