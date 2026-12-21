import type { Metadata } from "next";
import Text from "./text.mdx";
import { TextDocument } from "@/components/TextDocument";

export const metadata: Metadata = {
  title: "Stationary Sync Terms of Service",
  openGraph: {
    title: "Stationary Sync Terms of Service",
  },
};

export default function AccountTermsPage() {
  return (
    <TextDocument
      content={<Text />}
      file="app/legal/stationary-sync-terms/text.mdx"
    />
  );
}
