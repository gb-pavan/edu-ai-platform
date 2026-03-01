import Image from "next/image";

export default function ImageBlock({
  url,
  alt,
}: {
  url: string;
  alt: string;
}) {
  return (
    <div className="flex justify-center">
      <Image
        src={url}
        alt={alt}
        width={500}
        height={300}
        className="rounded-lg shadow-md"
      />
    </div>
  );
}