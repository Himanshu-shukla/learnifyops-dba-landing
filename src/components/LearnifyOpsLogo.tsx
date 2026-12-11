import Image from 'next/image';

export function LearnifyOpsLogo({ className, priority = false }: { className: string; priority?: boolean }) {
  return (
    <Image
      src="/assets/learnify-logo-big.webp"
      alt="LearnifyOps"
      width={180}
      height={60}
      priority={priority}
      className={`block w-auto ${className}`}
    />
  );
}
