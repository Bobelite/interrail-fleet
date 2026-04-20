import Image from 'next/image';

export function Logo() {
  return <Image src="/logo.webp" alt="Interrail" width={210} height={52} priority />;
}
