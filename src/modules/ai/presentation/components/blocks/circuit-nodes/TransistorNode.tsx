// export default function TransistorNode({ data }: any) {
//   return (
//     <div className="px-4 py-2 border bg-blue-100 rounded shadow">
//       🔺 {data.label} (NPN)
//     </div>
//   );
// }

// "use client";

// export default function TransistorNPNNode({ data }: any) {
//   return (
//     <div className="bg-white p-2">
//       <svg width="140" height="140" viewBox="0 0 140 140">
        
//         {/* Circle body */}
//         <circle cx="70" cy="70" r="40" fill="none" stroke="black" strokeWidth="2" />

//         {/* Base vertical line */}
//         <line x1="60" y1="30" x2="60" y2="110" stroke="black" strokeWidth="2" />

//         {/* Collector (RIGHT SIDE - upper) */}
//         <line x1="60" y1="50" x2="105" y2="25" stroke="black" strokeWidth="2" />

//         {/* Emitter (RIGHT SIDE - lower) */}
//         <line x1="60" y1="90" x2="105" y2="115" stroke="black" strokeWidth="2" />

//         {/* NPN Arrow (OUTWARD) */}
//         <polygon
//           points="100,110 110,115 100,120"
//           fill="black"
//         />

//         {/* Label */}
//         <text x="50" y="135" fontSize="14">
//           {data.label}
//         </text>

//       </svg>
//     </div>
//   );
// }

"use client";

export default function TransistorNPNNode({ data }: any) {
  return (
    <div className="bg-white p-2">
      <svg width="140" height="140" viewBox="0 0 140 140">

        {/* Circle body */}
        <circle cx="70" cy="70" r="40" fill="none" stroke="black" strokeWidth="2" />

        {/* Base vertical line */}
        <line x1="70" y1="30" x2="70" y2="110" stroke="black" strokeWidth="2" />

        {/* Collector (upper right) */}
        <line x1="70" y1="50" x2="105" y2="25" stroke="black" strokeWidth="2" />

        {/* Emitter (lower right) */}
        <line x1="70" y1="90" x2="105" y2="115" stroke="black" strokeWidth="2" />

        {/* Arrow aligned with emitter (OUTWARD for NPN) */}
        <polygon
          points="0,-5 12,0 0,5"
          fill="black"
          transform="translate(105 115) rotate(35)"
        />

        {/* Label */}
        <text x="50" y="135" fontSize="14">
          {data.label}
        </text>

      </svg>
    </div>
  );
}