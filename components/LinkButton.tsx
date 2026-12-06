import Link from "next/link";
import { Button, ButtonProps } from "@patternfly/react-core";

export function LinkButton({ children, href, ...props }: ButtonProps) {
  return (
    <Button
      {...props}
      component={(props: any) => (
        <Link {...props} href={href}>
          {children}
        </Link>
      )}
    />
  );
}
