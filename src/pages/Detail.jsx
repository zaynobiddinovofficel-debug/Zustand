import { useParams, useNavigate } from "react-router-dom";
import { Container, Button, Text, Card, Badge, Stack } from "@mantine/core";
import { useState, useEffect } from "react";
import { useAnimalStore } from "../store/animalStore";
import PageLoader from "../components/PageLoader";

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const animals = useAnimalStore(state => state.items);
  const [animal, setAnimal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setAnimal(animals.find(a => a.id === Number(id)));
      setLoading(false);
    }, 700);
    return () => clearTimeout(t);
  }, [animals, id]);

  if (loading) return <PageLoader />;
  if (!animal) return (
    <Container size="sm" mt="md">
      <Button mb="md" variant="outline" onClick={() => navigate("/")}>← Back</Button>
      <Text color="red">Animal not found!</Text>
    </Container>
  );

  return (
    <Container size="sm" mt="md">
      <Button mb="md" variant="outline" onClick={() => navigate("/")}>← Back</Button>
      <Card shadow="lg" padding="lg" radius="md">
        <Stack spacing="sm">
          <Text size="xl" fw={700}>{animal.name}</Text>
          <Badge color="teal" variant="light">{animal.category}</Badge>
          <Text>{animal.text}</Text>
          <Text c="dimmed">Habitat: {animal.habitat}</Text>
          <Text c="dimmed">Year: {animal.year}</Text>
        </Stack>
      </Card>
    </Container>
  );
}