import type { Metadata } from "next";
import JournalsPage from "@/components/JournalsPage";

export const metadata: Metadata = {
  title: "Christmas gift for new parents: keepsake journals | NeernMom",
  description:
    "Guided keepsake journals for a new dad or new mom. A Christmas gift they will keep for years.",
};

export default function Page() {
  return <JournalsPage />;
}
