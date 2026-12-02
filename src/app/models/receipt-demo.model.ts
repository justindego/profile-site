/** The five steps of the Budget Buddy receipt walkthrough, in order. */
export enum ReceiptStep {
  PhotoIn = 0,
  Read = 1,
  Extract = 2,
  Classify = 3,
  Confirm = 4,
}

export interface ReceiptStepInfo {
  step: ReceiptStep;
  title: string;
  description: string;
}

export interface CategoryScore {
  category: string;
  probability: number;
}

/** Sample data for the demo. Not real figures. */
export interface SampleReceipt {
  transcript: string;
  merchant: string;
  date: string;
  total: number;
  itemCount: number;
  scores: CategoryScore[];
  categories: string[];
  budgetLines: string[];
}
