import React from "react";
import { Modal, TextInput, Button, Select, NumberInput, Group } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useAnimalStore } from "../store/animalStore";

export default function AnimalModal({ opened, close, editing }) {
  const { addAnimal, updateAnimal } = useAnimalStore();

  const form = useForm({
    initialValues: editing || {
      name: "",
      text: "",
      category: "",
      year: new Date().getFullYear(),
      habitat: "",
    },
    validate: {
      name: v => (v.length < 2 ? "Name required" : null),
      text: v => (v.length < 5 ? "Description required" : null),
      category: v => (!v ? "Category required" : null),
      habitat: v => (!v ? "Habitat required" : null),
    },
  });

  React.useEffect(() => {
    if (editing) form.setValues(editing);
    else form.reset();
  }, [editing]);

  const handleSubmit = (values) => {
    if (editing) updateAnimal({ ...values, id: editing.id });
    else addAnimal({ ...values, id: Date.now() });
    close();
  };

  return (
    <Modal opened={opened} onClose={close} title={editing ? "Edit Animal" : "Add Animal"} size="lg" centered>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <TextInput label="Name" placeholder="Lion" {...form.getInputProps("name")} />
        <TextInput label="Description" placeholder="Large cat..." mt="sm" {...form.getInputProps("text")} />
        <Select
          label="Category"
          data={["Mammal", "Bird", "Reptile", "Fish", "Amphibian"]}
          mt="sm"
          {...form.getInputProps("category")}
        />
        <NumberInput label="Year" mt="sm" {...form.getInputProps("year")} />
        <TextInput label="Habitat" placeholder="Savanna" mt="sm" {...form.getInputProps("habitat")} />
        <Group position="right" mt="md">
          <Button type="submit" variant="gradient" gradient={{ from: "indigo", to: "cyan" }}>
            {editing ? "Update" : "Add"}
          </Button>
        </Group>
      </form>
    </Modal>
  );
}