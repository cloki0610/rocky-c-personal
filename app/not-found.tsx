import type { Metadata } from "next";

import StatusPage from "./components/StatusPage";
import ButtonLink from "./components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Rocky.C - Page not found",
};

export default function NotFound() {
  return (
    <StatusPage
      eyebrow="404"
      title="This page doesn't exist"
      message="The link may be old or mistyped. The games are all still here."
    >
      <ButtonLink href="/games">See all games</ButtonLink>
      <ButtonLink href="/" variant="outline">
        Go home
      </ButtonLink>
    </StatusPage>
  );
}
