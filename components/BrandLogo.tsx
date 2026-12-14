import Image from "next/image";
import Link from "next/link";

export function BrandLogo() {
  return <Link href="/" className="brand-logo" aria-label="Criative May, página inicial">
    <Image src="/images/logo/criative-may-cropped.webp" alt="" width={105} height={105} unoptimized />
  </Link>;
}
