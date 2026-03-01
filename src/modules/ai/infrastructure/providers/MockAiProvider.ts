import { AiProvider } from "../../domain/repositories/AiProvider";
import { AiResponse } from "../../domain/entities/AiResponse";

export class MockAiProvider implements AiProvider {
  async generate(): Promise<AiResponse> {
    return {
      blocks: [
        { type: "text", content: "This is AI generated explanation." },
        { type: "math", latex: "E = mc^2" },
        {
          type: "image",
          url: "https://picsum.photos/400",
          alt: "Random image",
        },
        {
          type: "graph",
          data: {
            x: [1, 2, 3, 4],
            y: [1, 4, 9, 16],
            label: "y = x^2",
          },
        },
        // {
        //   type: "circuit",
        //   components: [
        //     { type: "resistor", position: { x: 50, y: 50 } },
        //   ],
        // },
        {
          type: "circuit",
          nodes: [
            {
              id: "VCC",
              type: "voltageSource",
              position: { x: 250, y: 50 },
              data: { label: "VCC" },
            },
            {
              id: "R1",
              type: "resistor",
              position: { x: 250, y: 150 },
              data: { label: "R1" },
            },
            {
              id: "R2",
              type: "resistor",
              position: { x: 450, y: 150 },
              data: { label: "R2" },
            },
            {
              id: "Q1",
              type: "transistorNPN",
              position: { x: 350, y: 300 },
              data: { label: "Q1" },
            },
            {
              id: "GND",
              type: "ground",
              position: { x: 350, y: 450 },
              data: { label: "GND" },
            },
          ],
          edges: [
            { id: "e1", source: "VCC", target: "R1" },
            { id: "e2", source: "R1", target: "Q1", label: "Ib" },
            { id: "e3", source: "Q1", target: "GND", label: "Ie" },
            { id: "e4", source: "R2", target: "GND" },
          ],
        }
      ],
    };
  }
}