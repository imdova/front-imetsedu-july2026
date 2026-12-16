import { Award, ExternalLink, Star, Users } from "lucide-react";

import { getInitials } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SmartImage } from "@/components/shared/smart-image";
import type { CourseRow } from "@/types";

import { tr } from "./tr";

/* ------------------------------------------------------------------ */
/* Instructor — real profile, renders only the fields that exist        */
/* ------------------------------------------------------------------ */
export function CourseInstructor({
  locale,
  title,
  profile,
  fallbackName,
}: {
  locale: string;
  title: string;
  profile?: CourseRow["instructorProfile"];
  /** The course's real instructor name, when no profile is filled in. */
  fallbackName?: string;
}) {
  const name = profile?.name || fallbackName;
  if (!name) return null;

  const chips = [
    ...(profile?.yearsExperience
      ? [tr(locale, `${profile.yearsExperience}+ Years Experience`, `${profile.yearsExperience}+ سنة خبرة`)]
      : []),
    ...(profile?.certifications ?? []),
  ];

  return (
    <section id="instructor" className="scroll-mt-32">
      <p className="font-heading text-xl font-semibold">{title}</p>
      <div className="mt-4 rounded-2xl border border-border/70 bg-card p-5 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          {profile?.image ? (
            <span className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-muted ring-1 ring-border">
              {/* An admin-pasted URL, possibly from any host. SmartImage
                  optimizes it when the host is on the allow-list and renders a
                  plain sized, lazy <img> when it is not, instead of throwing. */}
              <SmartImage
                src={profile.image}
                alt={name}
                width={80}
                height={80}
                sizes="80px"
                className="size-full object-cover"
              />
            </span>
          ) : (
            <Avatar className="size-20 shrink-0 rounded-2xl border">
              <AvatarFallback className="rounded-2xl bg-primary/10 text-xl font-semibold text-primary">
                {getInitials(name)}
              </AvatarFallback>
            </Avatar>
          )}

          <div className="min-w-0 flex-1">
            <p className="font-heading text-lg font-bold text-foreground">{name}</p>
            {profile?.title && <p className="text-sm font-medium text-primary">{profile.title}</p>}

            {chips.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {chips.map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
                  >
                    <Award className="size-3" /> {c}
                  </span>
                ))}
              </div>
            )}

            {profile?.bio && (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{profile.bio}</p>
            )}

            {profile?.hospitals?.length ? (
              <p className="mt-3 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">
                  {tr(locale, "Experience at: ", "خبرة في: ")}
                </span>
                {profile.hospitals.join(" · ")}
              </p>
            ) : null}

            {(profile?.studentsTaught || profile?.rating || profile?.linkedIn) && (
              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-border/60 pt-3 text-sm">
                {profile?.studentsTaught ? (
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <Users className="size-4 text-primary" />
                    <span className="font-semibold tabular-nums text-foreground">
                      {profile.studentsTaught.toLocaleString()}
                    </span>
                    {tr(locale, "students", "طالب")}
                  </span>
                ) : null}
                {profile?.rating ? (
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <Star className="size-4 fill-amber-400 text-amber-400" />
                    <span className="font-semibold tabular-nums text-foreground">
                      {profile.rating.toFixed(1)}
                    </span>
                    {tr(locale, "instructor rating", "تقييم المحاضر")}
                  </span>
                ) : null}
                {profile?.linkedIn ? (
                  <a
                    href={profile.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                  >
                    <ExternalLink className="size-4" /> LinkedIn
                  </a>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
