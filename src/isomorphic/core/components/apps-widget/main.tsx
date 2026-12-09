"use client";

import { msg } from "@lingui/core/macro";
import { EmptyState } from "@mantine/core";
import { PageHeader, Panel } from "@radio-aktywne/ui";

import type { AppsWidgetInput } from "./types";

import { useIdentity } from "../../../identity/hooks/use-identity";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { AppItem } from "./components/app-item";

export function AppsWidget({ apps }: AppsWidgetInput) {
  const { identity } = useIdentity();
  const { localization } = useLocalization();

  const name = identity.user?.traits.names.display;
  const title = name
    ? localization.localize(msg({ message: `Hello, ${name}` }))
    : localization.localize(msg({ message: "Hello" }));

  if (apps.length === 0)
    return (
      <>
        <PageHeader title={title} />
        <Panel title={localization.localize(msg({ message: "Apps" }))}>
          <EmptyState
            title={localization.localize(msg({ message: "No apps" }))}
          />
        </Panel>
      </>
    );

  return (
    <>
      <PageHeader title={title} />
      {apps.map((app, index) => (
        <AppItem app={app} key={index} />
      ))}
    </>
  );
}
