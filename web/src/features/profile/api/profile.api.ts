import { api } from "@/lib/axios";

import type {
  IProfile,
  IPublicProfile,
  IProfileInput,
  IUpdateProfileInput,
  IUpdateProfileTypeInput,
} from "../types/profile.type";

export async function getCurrentProfile(): Promise<IProfile> {
  const { data } = await api.get<IProfile>("/profile/me");

  return data;
}

export async function getPublicProfile(
  handle: string,
): Promise<IPublicProfile> {
  const { data } = await api.get<IPublicProfile>(`/profile/${handle}`);

  return data;
}

export async function createProfile(body: IProfileInput): Promise<IProfile> {
  const { data } = await api.post<IProfile>("/profile", body);

  return data;
}

export async function updateProfile(
  body: IUpdateProfileInput,
): Promise<IProfile> {
  const { data } = await api.patch<IProfile>("/profile", body);

  return data;
}

export async function updateProfileType(
  body: IUpdateProfileTypeInput,
): Promise<IProfile> {
  const { data } = await api.patch<IProfile>("/profile/type", body);

  return data;
}
