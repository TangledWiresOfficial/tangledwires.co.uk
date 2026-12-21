import type { Metadata } from "next";
import Text from "./text.mdx";
import { TextDocument } from "@/components/TextDocument";

export const metadata: Metadata = {
  title: "Security Policy",
  openGraph: {
    title: "Security Policy",
  },
};

export default function SecurityPolicyPage() {
  return (
    <TextDocument
      content={<Text />}
      file="app/legal/security-policy/text.mdx"
    />
  );
}
