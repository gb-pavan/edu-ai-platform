export default function GroundNode({ data }: any) {
  return (
    <div className="px-4 py-2 border bg-gray-200 rounded shadow">
      ⏚ {data.label}
    </div>
  );
}