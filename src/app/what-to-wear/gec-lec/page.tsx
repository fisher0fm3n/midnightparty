import type { Metadata } from "next";
import { DressPage, GecLecLooks } from "@/components/Dress";
import { dressPages } from "@/lib/dress";

const page = dressPages[0];

export const metadata: Metadata = { title: `What to wear · ${page.who}` };

export default function GecLecDress() {
  return (
    <DressPage who={page.who}>
      <GecLecLooks />
    </DressPage>
  );
}
