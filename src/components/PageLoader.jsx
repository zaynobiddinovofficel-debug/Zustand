import React from "react";
import { Center } from "@mantine/core";
import { CssLoader } from "./CssLoader";

export default function PageLoader() {
  return (
    <Center h="100vh">
      <CssLoader />
    </Center>
  );
}