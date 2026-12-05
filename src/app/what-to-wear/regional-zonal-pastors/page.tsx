import type { Metadata } from "next";
import { Uniform } from "@/components/Dress";

// Regional and Zonal Pastors wear the staff costume (the main link's uniform). A page of its own,
// shared by link: nothing on the site links here.
export const metadata: Metadata = { title: "What to wear · Regional & Zonal Pastors" };

export default function PastorsDress() {
  return <Uniform link="main" pageTitle="Regional & Zonal Pastors" />;
}
