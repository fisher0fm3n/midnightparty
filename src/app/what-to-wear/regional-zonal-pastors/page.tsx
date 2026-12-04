import type { Metadata } from "next";
import { DressPage, StaffLooks } from "@/components/Dress";
import { dressPages } from "@/lib/dress";

// Regional and Zonal Pastors wear the staff costume.
const page = dressPages[1];

export const metadata: Metadata = { title: `What to wear · ${page.who}` };

export default function PastorsDress() {
  return (
    <DressPage who={page.who}>
      <StaffLooks />
    </DressPage>
  );
}
