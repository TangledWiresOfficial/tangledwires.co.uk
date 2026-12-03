import {Content, Flex, FlexItem, PageSection} from "@patternfly/react-core";
import {useId} from "react";
import * as React from "react";

export function PageHeader({ title, description, actions }: { title?: React.ReactNode, description?: React.ReactNode, actions?: React.ReactNode }) {
  const titleId = useId();

  return (
    <PageSection isWidthLimited aria-labelledby={titleId}>
      <Flex>
        <FlexItem>
          <Content>
            <h1 id={titleId}>{title}</h1>
            {description && <p>{description}</p>}
          </Content>
        </FlexItem>
        <FlexItem align={{ default: "alignRight" }}>
          {actions}
        </FlexItem>
      </Flex>
    </PageSection>
  );
}
