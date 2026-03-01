"use client";

import "katex/dist/katex.min.css";
import { BlockMath } from "react-katex";

export default function MathBlock({ latex }: { latex: string }) {
  return (
    <div className="overflow-x-auto">
      <BlockMath math={latex} />
    </div>
  );
}

// npm uninstall react-katex
// npm install katex

// "use client";

// import katex from "katex";
// import "katex/dist/katex.min.css";
// import { useEffect, useRef } from "react";

// type Props = {
//   latex: string;
// };

// export default function MathBlock({ latex }: Props) {
//   const ref = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     if (ref.current) {
//       katex.render(latex, ref.current, {
//         throwOnError: false,
//       });
//     }
//   }, [latex]);

//   return <div ref={ref} className="overflow-x-auto" />;
// }