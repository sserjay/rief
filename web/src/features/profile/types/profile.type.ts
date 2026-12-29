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
