import type { Metadata } from "next";
import Text from "./text.mdx";
import { TextDocument } from "@/components/TextDocument";

export const metadata: Metadata = {
  title: "Stationary Sync Privacy Policy",
  openGraph: {
    title: "Stationary Sync Privacy Policy",
  },
};

export default function AccountPrivacyPage() {
  return (
    <TextDocument
      content={<Text />}
      file="app/legal/stationary-sync-privacy/text.mdx"
    />
  );
}
