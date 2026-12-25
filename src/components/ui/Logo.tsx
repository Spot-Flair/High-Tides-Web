import Image from "next/image";
import logo from "@/assets/images/logo.png";

/** Round guesthouse logo. */
export default function Logo({ size, alt }: { size: number; alt: string }) {
  return <Image src={logo} alt={alt} width={size} height={size} sizes={`${size}px`} loading="eager" style={{ display: "block" }} />;
}
