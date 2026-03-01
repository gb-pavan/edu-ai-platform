export default function VoltageSourceNode({ data }: any) {
  return (
    <div className="px-4 py-2 border bg-green-100 rounded shadow">
      🔋 {data.label}
    </div>
  );
}