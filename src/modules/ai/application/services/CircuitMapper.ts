import { Node, Edge } from "reactflow";
import { CircuitSchema } from "../../domain/entities/CircuitSchema";

export function mapCircuitToReactFlow(schema: CircuitSchema) {
  const nodes: Node[] = schema.components.map((c) => ({
    id: c.id,
    type: c.type,
    position: c.position ?? { x: 100, y: 100 },
    data: { label: `${c.id} ${c.value ?? ""}` },
  }));

  const edges: Edge[] = schema.connections.map((conn, index) => ({
    id: `e${index}`,
    source: conn.from.split(".")[0],
    target: conn.to.split(".")[0],
  }));

  return { nodes, edges };
}