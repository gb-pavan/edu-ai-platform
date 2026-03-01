
import TextBlock from "./blocks/TextBlock";
import MathBlock from "./blocks/MathBlock";
import ImageBlock from "./blocks/ImageBlock";
import GraphBlock from "./blocks/GraphBlock";
import CircuitBlock from "./blocks/CircuitBlock";
import AnimationBlock from "./blocks/AnimationBlock";
import { AiBlock } from "../../domain/entities/AiResponse";

type Props = {
  blocks: AiBlock[];
};

export default function AiRenderer({ blocks }: Props) {
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "text":
            return <TextBlock key={index} {...block} />;
          case "math":
            return <MathBlock key={index} {...block} />;
          case "image":
            return <ImageBlock key={index} {...block} />;
          case "graph":
            return <GraphBlock key={index} {...block} />;
          case "circuit":
            return <CircuitBlock key={index} {...block} />;
          case "animation":
            return <AnimationBlock key={index} {...block} />;
          default:
            return null;
        }
      })}
    </div>
  );
}