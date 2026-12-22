import { Stack, Text, Title } from "@mantine/core";
import { Paper } from "@radio-aktywne/ui";

import type { AppItemInput } from "./types";

export function AppItem({ app }: AppItemInput) {
  return (
    <Paper color={app.color} component="a" href={app.url}>
      <Stack align="center" h="100%" justify="center" p="md">
        <Text fz="h1">{app.emoji}</Text>
        <Title lineClamp={1} order={3}>
          {app.name}
        </Title>
      </Stack>
    </Paper>
  );
}
