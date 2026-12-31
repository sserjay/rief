import Image from "next/image";
import { MapPin } from "lucide-react";

import { IProfile } from "../../types/profile.type";

interface Props {
  profile: IProfile;
}

export default function PublicProfileHeader({ profile }: Props) {
  const initials = profile.name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const isBusiness = profile.type === "BUSINESS";

  return (
    <section className="mb-4 overflow-hidden rounded-2xl border bg-card shadow-sm">
      {/* Banner */}
      <div
        className={`relative h-32 sm:h-64 ${
          !profile.coverUrl
            ? "bg-linear-to-br from-primary/15 via-primary/10 to-primary/5"
            : "bg-muted"
        }`}
      >
        {profile.coverUrl && (
          <Image
            src={profile.coverUrl}
            alt={`${profile.name} cover`}
            fill
            sizes="(max-width: 640px) 100vw, 1200px"
            className="object-cover"
          />
        )}
      </div>

      {/* Profile Information */}
      <div className="p-4 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            {/* Avatar */}
            <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-primary/10 text-xl font-bold shadow sm:size-28">
              {profile.avatarUrl ? (
                <Image
                  src={profile.avatarUrl}
                  alt={`${profile.name} profile picture`}
                  width={112}
                  height={112}
                  sizes="112px"
                  className="size-full object-cover"
                />
              ) : (
                initials
              )}
            </div>

            {/* Name & Details */}
            <div className="min-w-0">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {profile.name}
              </h1>

              {/* Headline */}
              {profile.headline && (
                <p className="mt-1 text-sm font-medium text-muted-foreground sm:text-base">
                  {profile.headline}
                </p>
              )}

              {/* Location */}
              {profile.location && (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <MapPin className="size-4 shrink-0" />
                  <span>{profile.location}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bio */}
        {profile.bio && (
          <div className="mt-7 border-t pt-5">
            <h2 className="mb-2 text-xl font-semibold tracking-tight">
              About {isBusiness ? "us" : "me"}
            </h2>

            <p className="max-w-3xl whitespace-pre-line leading-7 text-muted-foreground">
              {profile.bio}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
