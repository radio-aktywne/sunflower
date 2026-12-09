import type { PageViewInput } from "../../../types";
import type { Schemas } from "./schemas";

import { Page } from "../../../../common/core/components/generic/page";
import { AppsWidget } from "../../../../isomorphic/core/components/apps-widget";
import { state } from "../../../../server/state/vars/state";
import { constants } from "./constants";

export async function HomePageView({}: PageViewInput<
  typeof Schemas.Path,
  typeof Schemas.Query
>) {
  const apps = state.current.config.apps;

  return (
    <Page columns={apps.length > 0 ? constants.columns : undefined}>
      <AppsWidget apps={apps} />
    </Page>
  );
}
