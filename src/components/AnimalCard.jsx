import { Card, Text, Badge, ActionIcon, Loader } from "@mantine/core";
import { IconTrash, IconPencil } from "@tabler/icons-react";
import { useAnimalStore } from "../store/animalStore";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function AnimalCard({ animal, onEdit }) {
  const { deleteAnimal } = useAnimalStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleDelete = (e) => {
    e.stopPropagation();
    setLoading(true);
    setTimeout(() => {
      deleteAnimal(animal.id);
      setLoading(false);
    }, 600);
  };

  return (
    <Card
      shadow="md"
      padding="lg"
      radius="md"
      withBorder
      style={{ cursor: "pointer", transition: "transform 0.2s", display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}
      onClick={() => navigate(`/detail/${animal.id}`)}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <div>
        <Text fw={700} size="lg" mb="xs">{animal.name}</Text>
        <Badge color="teal" variant="light">{animal.category}</Badge>
        <Text size="sm" mt="sm" c="dimmed">{animal.text}</Text>
      </div>

      <div style={{ marginTop: 20, display: "flex", justifyContent: "flex-end", gap: 12 }}>
        <ActionIcon size="lg" radius="md" color="blue" onClick={(e) => { e.stopPropagation(); onEdit(animal); }}>
          <IconPencil size={22} />
        </ActionIcon>
        <ActionIcon size="lg" radius="md" color="red" onClick={handleDelete}>
          {loading ? <Loader size={22} /> : <IconTrash size={22} />}
        </ActionIcon>
      </div>
    </Card>
  );
}