import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReceiptStep } from '../../models/receipt-demo.model';
import { ProfileService } from '../../services/profile.service';

/**
 * A step-by-step walkthrough of Budget Buddy's receipt pipeline, using sample data.
 * Nothing here talks to a server.
 */
@Component({
  selector: 'app-receipt-demo',
  imports: [FormsModule, CurrencyPipe, DecimalPipe],
  templateUrl: './receipt-demo.html',
  styleUrl: './receipt-demo.css',
})
export class ReceiptDemoComponent {
  protected readonly profile = inject(ProfileService);

  protected readonly ReceiptStep = ReceiptStep;
  protected readonly steps = this.profile.receiptSteps;
  protected readonly receipt = this.profile.sampleReceipt;
  protected readonly threshold = this.profile.confidenceThreshold;

  protected readonly current = signal(ReceiptStep.PhotoIn);
  protected readonly confirmed = signal(false);

  protected selectedCategory = this.receipt.categories[0];
  protected selectedLine = this.receipt.budgetLines[0];

  protected readonly currentTitle = computed(() => this.steps[this.current()].title);
  protected readonly isFirst = computed(() => this.current() === ReceiptStep.PhotoIn);
  protected readonly isLast = computed(() => this.current() === ReceiptStep.Confirm);

  /** The first few lines of the slip, shown on the "photo" step before it is read. */
  protected readonly slipHeader = this.receipt.transcript.split('\n').slice(0, 3).join('\n');

  /** Highest-scoring category. Pre-selected when it clears the threshold. */
  protected readonly topScore = this.receipt.scores[0];

  goTo(step: ReceiptStep): void {
    const lastStep = this.steps.length - 1;
    this.current.set(Math.max(0, Math.min(lastStep, step)));
    if (this.current() !== ReceiptStep.Confirm) {
      this.confirmed.set(false);
    }
  }

  next(): void {
    this.goTo(this.current() + 1);
  }

  back(): void {
    this.goTo(this.current() - 1);
  }

  confirm(): void {
    this.confirmed.set(true);
  }

  restart(): void {
    this.selectedCategory = this.receipt.categories[0];
    this.selectedLine = this.receipt.budgetLines[0];
    this.goTo(ReceiptStep.PhotoIn);
  }
}
