import Elysia from "elysia";
import { authGuard } from "../../plugins/auth-guard";
import { serviceService } from "./service";
import { serviceSchema, updateServiceSchema } from "./schema";

export const serviceModule = new Elysia({
  prefix: "/service",
  tags: ["Service"],
})
  .use(authGuard)

  // Create service
  .post(
    "",
    async ({ user, body, set }) => {
      const service = await serviceService.create(user.id, body);

      set.status = 201;

      return service;
    },
    {
      auth: true,
      body: serviceSchema,
    },
  )

  // Get current user's services
  .get(
    "/me",
    async ({ user }) => {
      return serviceService.getAll(user.id);
    },
    {
      auth: true,
    },
  )

  // Get service by ID
  .get(
    "/:id",
    async ({ user, params: { id } }) => {
      return serviceService.getById(user.id, id);
    },
    {
      auth: true,
    },
  )

  // Update service
  .patch(
    "/:id",
    async ({ user, body, params: { id } }) => {
      return serviceService.update(user.id, id, body);
    },
    {
      auth: true,
      body: updateServiceSchema,
    },
  )

  // Delete service
  .delete(
    "/:id",
    async ({ user, params: { id } }) => {
      return serviceService.delete(user.id, id);
    },
    {
      auth: true,
    },
  );
