import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";

import { VeilidProvider } from "./hooks/veilid-hooks.tsx";
import {
  Box,
  ChakraProvider,
  Spinner,
  Theme,
  defineStyleConfig,
  extendTheme,
} from "@chakra-ui/react";
import { mode } from "@chakra-ui/theme-tools";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const components = {
  Container: defineStyleConfig({
    baseStyle: (props) => ({
      display: "flex",
      flexDirection: "column",
      background: mode("white", "purple.800")(props),
      border: mode("1px", "0px")(props),
      borderColor: mode("gray.100", "")(props),
      gap: 6,
      borderRadius: 16,
      p: 4,
      width: "500px",
    }),
  }),
};

const config: Theme["config"] = {
  initialColorMode: "system",
  useSystemColorMode: true,
};

const theme = extendTheme({
  config,
  components,
});

const queryClient = new QueryClient();

(async function main() {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <ChakraProvider theme={theme}>
        <QueryClientProvider client={queryClient}>
          <VeilidProvider>
            <Suspense
              fallback={
                <Box w="100%" h="100%" display="flex" alignItems="center">
                  <Box m="auto" display="flex">
                    <Spinner size="xl" />
                  </Box>
                </Box>
              }
            >
              <App />
            </Suspense>
          </VeilidProvider>
        </QueryClientProvider>
      </ChakraProvider>
    </React.StrictMode>
  );
})();
