import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-5">
      <div className="flex items-center gap-3 px-4">
        <Image src={'/logo.webp'} width={35} height={35} alt="Logo" className="rounded" />
        <div className="text-lg text-primary">Hana Fashion</div>
      </div>
      <Link href={'/dashboard'}>Enterprise Resource Planning</Link>
    </div>
  );
}
