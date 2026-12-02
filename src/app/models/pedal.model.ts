/** The stacks a project can use. Each one is a pedal in the signal chain. */
export type StackId = 'angular' | 'dotnet' | 'sql' | 'mobile' | 'cpp' | 'ai';

export interface Pedal {
  id: StackId;
  name: string;
  /** Small label above the name, e.g. "Front end". */
  kind: string;
  /** Resting angle of the knob pointer, in degrees. Purely visual. */
  knobAngle: number;
}
