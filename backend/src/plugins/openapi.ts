import { Elysia } from "elysia";
import { openapi } from "@elysia/openapi";
import { OpenAPI } from "../lib/auth";

export const openApiPlugin = new Elysia({
  name: "openapi-plugin",
}).use(
  openapi({
    documentation: {
      components: await OpenAPI.components,
      paths: await OpenAPI.getPaths(),
      info: {
        title: "Rief API",
        version: "1.2.0",
        contact: {
          name: "Rief",
        },
      },
    },
    path: "/docs",
  }),
);
