import type { Metadata } from "next";
import JournalsPage from "@/components/JournalsPage";

export const metadata: Metadata = {
  title: "Keepsake journals for a baby's first year | NeernMom",
  description:
    "Guided keepsake journals for new dads, new moms and expecting moms. A gift for the moments they never want to forget.",
};

export default function Page() {
  return <JournalsPage />;
}
