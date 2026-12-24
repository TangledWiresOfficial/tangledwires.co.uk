"use client";

import { Gallery, PageSection, Title } from "@patternfly/react-core";
import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import StationaryIcon from "@/app/projects/stationary/icon.png";

export default function Home() {
  return (
    <>
      <PageHeader title="Welcome" />
      <PageSection>
        <Title headingLevel="h2">TangledWires makes cool stuff.</Title>
      </PageSection>

      <PageHeader title="Our projects" />
      <PageSection>
        <Gallery hasGutter>
          <ProjectCard
            icon={StationaryIcon}
            name="Stationary"
            description="Stationary is an app for tracking which train and metro stations you've visited in Great Britain"
            pageUrl="/projects/stationary"
          />
        </Gallery>
      </PageSection>
    </>
  );
}
