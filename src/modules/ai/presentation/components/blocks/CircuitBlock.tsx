// "use client";

// export default function CircuitBlock({
//   components,
// }: {
//   components: {
//     type: string;
//     position: { x: number; y: number };
//   }[];
// }) {
//   return (
//     <svg width="400" height="200" className="border rounded">
//       {components.map((comp, index) => (
//         <rect
//           key={index}
//           x={comp.position.x}
//           y={comp.position.y}
//           width="60"
//           height="20"
//           fill="lightgray"
//           stroke="black"
//         />
//       ))}
//     </svg>
//   );
// }

"use client";

import ReactFlow, {
  Background,
  Controls,
  Edge,
  Node,
} from "reactflow";
import "reactflow/dist/style.css";
import ResistorNode from "./circuit-nodes/ResistorNode";
// import TransistorNode from "./circuit-nodes/TransistorNode";
import VoltageSourceNode from "./circuit-nodes/VoltageSourceNode";
import GroundNode from "./circuit-nodes/GroundNode";
import TransistorNPNNode from "./circuit-nodes/TransistorNode";

const nodeTypes = {
  resistor: ResistorNode,
  transistorNPN: TransistorNPNNode,
  voltageSource: VoltageSourceNode,
  ground: GroundNode,
};

export default function CircuitBlock({
  nodes,
  edges,
}: {
  nodes: Node[];
  edges: Edge[];
}) {
  return (
    <div style={{ width: "100%", height: 500 }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}

// "use client";

// import ReactFlow, { Background, Controls } from "reactflow";
// import "reactflow/dist/style.css";
// import { mapCircuitToReactFlow } from "../../../application/services/CircuitMapper";

// export default function CircuitBlock({ data }: { data: any }) {
//   const { nodes, edges } = mapCircuitToReactFlow(data);

//   return (
//     <div style={{ height: 600 }}>
//       <ReactFlow nodes={nodes} edges={edges}>
//         <Background />
//         <Controls />
//       </ReactFlow>
//     </div>
//   );
// }