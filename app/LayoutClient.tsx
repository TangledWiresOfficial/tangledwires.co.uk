"use client";

import { useTheme } from "@/hooks/useTheme";
import {
  Alert,
  Brand,
  Content,
  Flex,
  FlexItem,
  Icon,
  Masthead,
  MastheadBrand,
  MastheadContent,
  MastheadLogo,
  Page,
  PageFooter,
  PageSection,
  Toolbar,
  ToolbarContent,
  ToolbarGroup,
  ToolbarItem,
} from "@patternfly/react-core";
import Link from "next/link";
import { useRemoteData } from "@/hooks/useRemoteData";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBluesky,
  faFacebook,
  faGithub,
  faInstagram,
  faMastodon,
  faThreads,
} from "@fortawesome/free-brands-svg-icons";
import { useStyle } from "@/hooks/useStyle";

import "@patternfly/react-core/dist/styles/base.css";

export function LayoutClient({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  useTheme();
  useStyle();

  // There's more data in the response, but this is all we actually use
  const statusData = useRemoteData<{
    data: {
      attributes: {
        aggregate_state:
          "operational" | "degraded" | "downtime" | "maintenance";
      };
    };
  }>("https://status.tangledwires.co.uk/index.json");

  const masthead = (
    <Masthead>
      <MastheadBrand>
        <MastheadLogo>
          <Link href="/">
            <Brand
              className="show-dark"
              src="/images/logo_dark2.png"
              alt="TangledWires"
            />
            <Brand
              className="show-light"
              src="/images/logo_light2.png"
              alt="TangledWires"
            />
          </Link>
        </MastheadLogo>
      </MastheadBrand>
      <MastheadContent>
        <Toolbar>
          <ToolbarContent>
            <ToolbarGroup className="pf-m-align-end pf-m-spacer-none pf-m-spacer-md-on-md pf-m-action-group-plain">
              <ToolbarGroup className="pf-m-hidden pf-m-visible-on-lg pf-m-action-group-plain">
                <ToolbarItem>
                  <Link href="https://auth.tangledwires.co.uk/realms/master/account">
                    Account
                  </Link>
                </ToolbarItem>
              </ToolbarGroup>
            </ToolbarGroup>
          </ToolbarContent>
        </Toolbar>
      </MastheadContent>
    </Masthead>
  );

  const footer = (
    <PageFooter>
      <PageSection>
        <Link href="https://docs.tangledwires.co.uk/">Docs</Link> &middot;{" "}
        <Link href="/legal">Legal</Link> &middot;{" "}
        <Link href="/security-policy">Security Policy</Link> &middot;{" "}
        <Link href="https://status.tangledwires.co.uk/">Service Status</Link>
        <p>
          &copy; 2026 TangledWires Ltd
          <br />
          Registered in England and Wales &middot; Registered Number: 16997164
          <br />
          Registered Office: 20 Wenlock Road, London, England, N1 7GU - Legal
          mail only
        </p>
      </PageSection>
      <PageSection>
        <Content>
          <a
            href="https://www.facebook.com/tangledwiresofficial/"
            aria-label="Facebook"
          >
            <Icon size="xl">
              <FontAwesomeIcon icon={faFacebook} />
            </Icon>
          </a>
          <a
            href="https://www.instagram.com/tangledwiresofficial/"
            aria-label="Instagram"
          >
            <Icon size="xl">
              <FontAwesomeIcon icon={faInstagram} />
            </Icon>
          </a>
          <a
            href="https://www.threads.com/@tangledwiresofficial"
            aria-label="Threads"
          >
            <Icon size="xl">
              <FontAwesomeIcon icon={faThreads} />
            </Icon>
          </a>
          <a
            href="https://bsky.app/profile/tangledwires.co.uk"
            aria-label="Bluesky"
          >
            <Icon size="xl">
              <FontAwesomeIcon icon={faBluesky} />
            </Icon>
          </a>
          <a
            rel="me"
            href="https://fosstodon.org/@tangledwires"
            aria-label="Mastodon"
          >
            <Icon size="xl">
              <FontAwesomeIcon icon={faMastodon} />
            </Icon>
          </a>
          <a
            href="https://github.com/TangledWiresOfficial/"
            aria-label="GitHub"
          >
            <Icon size="xl">
              <FontAwesomeIcon icon={faGithub} />
            </Icon>
          </a>
        </Content>
      </PageSection>
    </PageFooter>
  );

  return (
    <html lang="en">
      <head>
        <script
          defer
          data-domain="tangledwires.co.uk"
          src="https://analytics.tangledwires.co.uk/js/script.js"
        ></script>
      </head>
      <body>
        <Flex
          direction={{ default: "column" }}
          flexWrap={{ default: "nowrap" }}
          spaceItems={{ default: "spaceItemsNone" }}
          style={{ height: "100%" }}
        >
          {statusData &&
            (statusData.data.attributes.aggregate_state === "degraded" ||
              statusData.data.attributes.aggregate_state === "downtime") && (
              <FlexItem>
                <Alert
                  isInline
                  isPlain
                  variant="warning"
                  title={
                    <p>
                      Some of our services are currently experiencing outages.
                      Please visit{" "}
                      <a href="https://status.tangledwires.co.uk/">
                        https://status.tangledwires.co.uk/
                      </a>{" "}
                      to find out more.
                    </p>
                  }
                />
              </FlexItem>
            )}
          {statusData &&
            statusData.data.attributes.aggregate_state === "maintenance" && (
              <FlexItem>
                <Alert
                  isInline
                  isPlain
                  variant="info"
                  title={
                    <p>
                      Some of our services are currently under maintenance.
                      Please visit{" "}
                      <a href="https://status.tangledwires.co.uk/">
                        https://status.tangledwires.co.uk/
                      </a>{" "}
                      to find out more.
                    </p>
                  }
                />
              </FlexItem>
            )}
          <FlexItem grow={{ default: "grow" }} style={{ minHeight: 0 }}>
            <Page masthead={masthead}>
              {children}
              <hr />
              {footer}
            </Page>
          </FlexItem>
        </Flex>
      </body>
    </html>
  );
}
