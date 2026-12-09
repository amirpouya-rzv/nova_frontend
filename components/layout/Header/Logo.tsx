
import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
        <Link href="/" className="group inline-flex items-center gap-2.5">
  <span className="relative flex size-10 items-center justify-center transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
    <Image
      src="/image/79879a3d-0480-41c6-b63f-85b4afb8dd9b.png"
      alt="logo"
      width={40}
      height={40}
      className="size-full rounded-xl object-cover"
    />
  </span>
</Link>
  );
}
