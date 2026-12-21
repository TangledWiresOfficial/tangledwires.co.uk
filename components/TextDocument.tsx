"use client";

import { LastUpdated } from "@/components/LastUpdated";
import { Content, PageSection } from "@patternfly/react-core";
import { JSX } from "react";

export type TextDocumentProps = {
  readonly content: JSX.Element;
  readonly file: string;
};

export function TextDocument({ content, file }: TextDocumentProps) {
  return (
    <PageSection>
      <LastUpdated file={file} />
      <br />
      <Content>{content}</Content>
    </PageSection>
  );
}
