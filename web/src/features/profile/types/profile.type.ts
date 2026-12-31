import type { IService } from "@/features/services/types/service.type";

export type TProfileType = "PERSONAL" | "BUSINESS";

export interface IProfile {
  id: string;
  userId: string;

  type: TProfileType;
  handle: string;
  name: string;
  headline: string | null;
  bio: string | null;

  avatarUrl: string | null;
  coverUrl: string | null;

  location: string | null;
  contactEmail: string | null;
  contactPhone: string | null;

  createdAt: string;
  updatedAt: string;
}

export interface IProfileInput {
  type: TProfileType;
  handle: string;
  name: string;
  headline?: string | null;
  bio?: string | null;

  avatarUrl?: string | null;
  coverUrl?: string | null;

  location?: string | null;
  contactEmail?: string | null;
  contactPhone?: string | null;
}

export interface IUpdateProfileTypeInput {
  type: TProfileType;
}

export type IUpdateProfileInput = Partial<Omit<IProfileInput, "type">>;

export interface IPublicProfile extends IProfile {
  services: IService[];
}
