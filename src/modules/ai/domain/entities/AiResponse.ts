export type TextBlock = {
  type: "text";
  content: string;
};

export type MathBlock = {
  type: "math";
  latex: string;
};

export type ImageBlock = {
  type: "image";
  url: string;
  alt: string;
};

export type GraphBlock = {
  type: "graph";
  data: {
    x: number[];
    y: number[];
    label: string;
  };
};

// export type CircuitBlock = {
//   type: "circuit";
//   components: {
//     type: string;
//     position: { x: number; y: number };
//   }[];
// };

// Graph Node Types for circuit

export type CircuitNodeType =
  | "resistor"
  | "transistorNPN"
  | "voltageSource"
  | "ground"
  | "capacitor"
  | "diode";

export type CircuitNode = {
  id: string;
  type: CircuitNodeType;
  position: { x: number; y: number };
  data: {
    label: string;
  };
};

export type CircuitEdge = {
  id: string;
  source: string;
  target: string;
  label?: string; // for current direction (Ic, Ib, etc.)
};

export type CircuitBlock = {
  type: "circuit";
  nodes: CircuitNode[];
  edges: CircuitEdge[];
};

export type AnimationBlock = {
  type: "animation";
  animationType: string;
  props: Record<string, any>;
};

export type AiBlock =
  | TextBlock
  | MathBlock
  | ImageBlock
  | GraphBlock
  | CircuitBlock
  | AnimationBlock;

export type AiResponse = {
  blocks: AiBlock[];
};