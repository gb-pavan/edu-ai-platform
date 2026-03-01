export type ComponentType =
  | "resistor"
  | "capacitor"
  | "inductor"
  | "npn"
  | "pnp"
  | "mosfet"
  | "voltageSource"
  | "ground"
  | "opamp";

export interface CircuitComponent {
  id: string;
  type: ComponentType;
  value?: string;
  position?: { x: number; y: number };
}

export interface CircuitConnection {
  from: string; // "Q1.collector"
  to: string;   // "R1"
}

export interface CircuitSchema {
  components: CircuitComponent[];
  connections: CircuitConnection[];
}