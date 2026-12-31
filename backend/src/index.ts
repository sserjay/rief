import cors from "@elysia/cors";
import { Elysia } from "elysia";

import { openApiPlugin } from "./plugins/openapi";
import { errorPlugin } from "./plugins/error";
import { authPlugin } from "./plugins/auth-mount";
import { cloudinaryPlugin } from "./plugins/cloudinary";

import { profileModule } from "./modules/profile";
import { serviceModule } from "./modules/service";

const PORT = Number(process.env.PORT) ?? 4000;

const corsConfig = {
  origin: String(process.env.FRONTEND_URL) ?? "http://localhost:4000",
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"],
};

const app = new Elysia()
  .use(cors(corsConfig))
  .use(errorPlugin)
  .use(openApiPlugin)
  .use(authPlugin)
  .use(cloudinaryPlugin)
  .use(profileModule)
  .use(serviceModule)
  .listen(PORT);

console.log(`Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
