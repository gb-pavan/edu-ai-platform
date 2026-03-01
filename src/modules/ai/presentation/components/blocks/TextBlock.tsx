export default function TextBlock({ content }: { content: string }) {
  return (
    <div className="text-lg leading-relaxed">
      {content}
    </div>
  );
}