import Image from "next/image";
import Link from "next/link";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-pink" aria-label="Criative May — início">
      <Image src="/images/logo/criative-may-cropped.webp" alt="Logo Criative May" width={compact ? 90 : 105} height={compact ? 90 : 105} className="h-16 w-auto object-contain" />
      
    </Link>
  );
}

