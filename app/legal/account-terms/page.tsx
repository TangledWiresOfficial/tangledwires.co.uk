import type { Metadata } from "next";
import Text from "./text.mdx";
import { TextDocument } from "@/components/TextDocument";

export const metadata: Metadata = {
  title: "TangledWires Account Terms of Service",
  openGraph: {
    title: "TangledWires Account Terms of Service",
  },
};

export default function AccountTermsPage() {
  return (
    <TextDocument content={<Text />} file="app/legal/account-terms/text.mdx" />
  );
}
