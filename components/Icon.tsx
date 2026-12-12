import Image from "next/image";

export default function Icon({
  src,
  alt = "",
  title,
  size = 28,
  invert = false,
  className = "",
}: {
  src: string;
  alt?: string;

  title?: string;

  size?: number;

  invert?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      title={title}
      width={size}
      height={size}
      unoptimized
      className={`shrink-0 object-contain ${invert ? "invert" : ""} ${className}`}
    />
  );
}
