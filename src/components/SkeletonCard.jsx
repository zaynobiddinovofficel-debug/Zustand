import { Card, Skeleton, Badge } from "@mantine/core";

export default function SkeletonCard() {
  return (
    <Card shadow="sm" padding="lg" radius="md">
      <Skeleton height={20} mb={8} />
      <Skeleton height={16} width="50%" mb={6} />
      <Skeleton height={14} width="80%" mb={6} />
      <Badge variant="light" color="gray" mt="sm" />
    </Card>
  );
}