import type { Metadata } from "next";
import { Uniform } from "@/components/Dress";

// The GEC & LEC uniform on a page of its own, shared by link: nothing on the site links here.
export const metadata: Metadata = { title: "What to wear · GEC & LEC" };

export default function GecLecDress() {
  return <Uniform link="gec-lec" pageTitle="GEC & LEC" />;
}
