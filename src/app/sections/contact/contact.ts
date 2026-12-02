import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { ProfileService } from '../../services/profile.service';

const COPY_LABEL = 'Copy address';
const RESET_AFTER_MS = 1800;

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent {
  protected readonly contact = inject(ProfileService).contact;
  protected readonly copyLabel = signal(COPY_LABEL);

  private readonly emailText = viewChild.required<ElementRef<HTMLElement>>('emailText');

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.contact.email);
      this.showCopyResult('Copied');
    } catch {
      // Clipboard can be blocked. Select the address so the visitor can copy it themselves.
      this.selectEmail();
      this.showCopyResult('Selected, press Ctrl+C');
    }
  }

  private selectEmail(): void {
    const range = document.createRange();
    range.selectNodeContents(this.emailText().nativeElement);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  }

  private showCopyResult(message: string): void {
    this.copyLabel.set(message);
    setTimeout(() => this.copyLabel.set(COPY_LABEL), RESET_AFTER_MS);
  }
}
