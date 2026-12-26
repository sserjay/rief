import Elysia from "elysia";
import { auth } from "../lib/auth";

export const authPlugin = new Elysia({ name: "auth-plugin" }).mount(
  "/auth",
  auth.handler,
);
