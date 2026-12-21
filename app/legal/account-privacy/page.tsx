import type { Metadata } from "next";
import Text from "./text.mdx";
import { TextDocument } from "@/components/TextDocument";

export const metadata: Metadata = {
  title: "TangledWires Account Privacy Policy",
  openGraph: {
    title: "TangledWires Account Privacy Policy",
  },
};

export default function AccountPrivacyPage() {
  return (
    <TextDocument
      content={<Text />}
      file="app/legal/account-privacy/text.mdx"
    />
  );
}
