import { Component, input, output } from '@angular/core';
import { Pedal } from '../../models/pedal.model';

/** One stomp-box in the signal chain. Click to switch it on or off. */
@Component({
  selector: 'app-pedal',
  templateUrl: './pedal.html',
  styleUrl: './pedal.css',
})
export class PedalComponent {
  readonly pedal = input.required<Pedal>();
  readonly engaged = input(false);

  readonly toggled = output<void>();
}
