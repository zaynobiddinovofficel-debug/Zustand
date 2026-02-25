import { Grid, Container, Title, Button, Group } from "@mantine/core";
import { useState, useEffect } from "react";
import { useAnimalStore } from "../store/animalStore";
import AnimalCard from "../components/AnimalCard";
import AnimalModal from "../components/AnimalModal";
import { ActionToggle } from "../components/ActionToggle";
import PageLoader from "../components/PageLoader";

export default function Home() {
  const animals = useAnimalStore(state => state.items);
  const [opened, setOpened] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <PageLoader />;

  return (
    <Container size="xl" mt="md">
      <Group position="apart" mb="xl" align="center">
        <Title order={2}>Animals</Title>
        <div style={{ display: "flex", gap: 12 }}>
          <Button
            variant="gradient"
            gradient={{ from: 'indigo', to: 'cyan' }}
            onClick={() => { setEditing(null); setOpened(true); }}
          >
            Add Animal
          </Button>
          <ActionToggle />
        </div>
      </Group>

      <Grid gutter="xl">
        {animals.map(animal => (
          <Grid.Col span={{ base: 12, sm: 6, md: 3 }} key={animal.id}>
            <AnimalCard
              animal={animal}
              onEdit={(a) => { setEditing(a); setOpened(true); }}
            />
          </Grid.Col>
        ))}
      </Grid>

      <AnimalModal
        opened={opened}
        close={() => setOpened(false)}
        editing={editing}
      />
    </Container>
  );
}