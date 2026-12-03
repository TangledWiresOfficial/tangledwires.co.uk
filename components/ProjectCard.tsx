import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
  Icon,
} from "@patternfly/react-core";
import Image, { ImageProps } from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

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
        <Link href={pageUrl}>Read more</Link>
      </CardFooter>
    </Card>
  );
}
