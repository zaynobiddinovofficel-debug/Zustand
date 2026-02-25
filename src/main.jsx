import React from "react";
import ReactDOM from "react-dom/client";
import { MantineProvider } from "@mantine/core";
import App from "./App";
import "./index.css";
import '@mantine/core/styles.css';

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MantineProvider
      withGlobalStyles
      withNormalizeCSS
      theme={{
        colorScheme: "light",
        fontFamily: "Inter, sans-serif",
        primaryColor: "blue",
        headings: { fontFamily: "Greycliff CF, sans-serif" },
      }}
    >
      <App />
    </MantineProvider>
  </React.StrictMode>
);