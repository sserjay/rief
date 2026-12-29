import { api } from "@/lib/axios";
import { IProfile } from "../types/profile.type";
import { UpdateProfileInput } from "../schemas/profile.schema";

export async function getCurrentProfile(): Promise<IProfile> {
  const { data } = await api.get<IProfile>(`/profile/me`);

  return data;
}

export async function getPublicProfile(handle: string): Promise<IProfile> {
  const { data } = await api.get<IProfile>(`/profile/${handle}`);

  return data;
}

export async function updateProfile(
  body: UpdateProfileInput,
): Promise<IProfile> {
  const { data } = await api.patch<IProfile>("/profile", body);

  return data;
}
