import Link from "next/link";
import Image from "next/image";

/**
 * The logo artwork on its own. Use where the mark is decorative — inside
 * cards or section headers — so the page isn't littered with links home.
 */
export function LogoMark({
  className = "h-10 w-auto",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/qrdose.svg"
      alt="QRDose"
      width={469}
      height={120}
      priority={priority}
      className={className}
    />
  );
}

export function Logo({
  className = "",
  markClassName = "h-10 w-auto",
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <Link href="/" className={`inline-flex items-center ${className}`}>
      <LogoMark className={markClassName} priority />
    </Link>
  );
}
