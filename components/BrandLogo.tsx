import Image from "next/image";
import Link from "next/link";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-pink" aria-label="Criative May — início">
      <Image src="/images/logo/criative-may.png" alt="Logo Criative May" width={compact ? 48 : 64} height={compact ? 48 : 64} priority className="rounded-full border border-brand-lilac/30 bg-white object-cover" />
      {!compact && <span className="font-display text-xl text-ink">Criative May</span>}
    </Link>
  );
}

