"use client";

import { useEffect } from "react";

import StatusPage from "./components/StatusPage";
import ButtonLink, { buttonClass } from "./components/ui/ButtonLink";

type ErrorPageProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

/** Shown in place of a page that crashed; the navigation bar stays usable. */
export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPage
      eyebrow="Error"
      title="Something went wrong"
      message="This page hit an unexpected problem. Trying again usually fixes it, but a game in progress will start over."
    >
      <button
        type="button"
        onClick={() => retry()}
        className={`cursor-pointer ${buttonClass()}`}
      >
        Try again
      </button>
      <ButtonLink href="/games" variant="outline">
        See all games
      </ButtonLink>
    </StatusPage>
  );
}
