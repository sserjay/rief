import { Elysia, t } from "elysia";
import { v2 as cloudinary } from "cloudinary";

import { authGuard } from "./auth-guard";
import { AppError } from "./error";

import { profileRepository } from "../modules/profile/repository";

export const cloudinaryPlugin = new Elysia({
  name: "cloudinary",
  tags: ["Cloudinary"],
})
  .use(authGuard)
  .post(
    "/api/cloudinary/signature",
    async ({ user, body }) => {
      const profile = await profileRepository.findByUserId(user.id);

      if (!profile) {
        throw AppError.notFound("Profile not found");
      }

      const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
      const apiKey = process.env.CLOUDINARY_API_KEY;
      const apiSecret = process.env.CLOUDINARY_API_SECRET;

      if (!cloudName || !apiKey || !apiSecret) {
        throw new Error("Cloudinary environment variables are missing");
      }

      const timestamp = Math.floor(Date.now() / 1000);

      const params = {
        timestamp,
        folder: `rief/profiles/${profile.id}/${body.imageType}`,
      };

      const signature = cloudinary.utils.api_sign_request(params, apiSecret);

      return {
        signature,
        timestamp,
        folder: params.folder,
        cloudName,
        apiKey,
      };
    },
    {
      auth: true,
      body: t.Object({
        imageType: t.Union([t.Literal("avatarUrl"), t.Literal("coverUrl")]),
      }),
      detail: {
        description:
          "Generates a secure signature for uploading profile images directly to Cloudinary. Requires authentication and an existing profile.",
      },
    },
  );
