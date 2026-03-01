// export default function ResistorNode({ data }: any) {
//   return (
//     <div className="px-4 py-2 border bg-white rounded shadow">
//       ⚡ {data.label}
//     </div>
//   );
// }

"use client";

export default function ResistorNode({ data }: any) {
  return (
    <div className="bg-white p-2">
      <svg width="100" height="40">
        <polyline
          points="0,20 10,20 15,10 25,30 35,10 45,30 55,10 65,30 75,20 85,20"
          fill="none"
          stroke="black"
          strokeWidth="2"
        />
        <text x="30" y="38" fontSize="12">
          {data.label}
        </text>
      </svg>
    </div>
  );
}