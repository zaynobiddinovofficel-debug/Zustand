import { ActionIcon, Group, useMantineColorScheme } from "@mantine/core";
import { IconSun, IconMoon } from "@tabler/icons-react";

export function ActionToggle() {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();

  return (
    <Group position="center">
      <ActionIcon
        onClick={() => toggleColorScheme()}
        size="xl"
        radius="md"
        variant="default"
      >
        {colorScheme === "light" ? <IconMoon /> : <IconSun />}
      </ActionIcon>
    </Group>
  );
}