import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
  Icon,
} from "@patternfly/react-core";
import Image, { ImageProps } from "next/image";
import { ReactNode } from "react";
import { LinkButton } from "./LinkButton";

export function ProjectCard({
  icon,
  name,
  description,
  pageUrl,
}: {
  icon: ImageProps["src"];
  name: ReactNode;
  description: ReactNode;
  pageUrl: string;
}) {
  return (
    <Card>
      <CardHeader>
        <Icon size="2xl">
          <Image src={icon} alt={`${name} icon`} />
        </Icon>
      </CardHeader>
      <CardTitle>{name}</CardTitle>
      <CardBody>{description}</CardBody>
      <CardFooter>
        <LinkButton href={pageUrl}>Read more</LinkButton>
      </CardFooter>
    </Card>
  );
}
