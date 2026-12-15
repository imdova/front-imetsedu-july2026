import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { InboxIcon, PlusIcon } from "lucide-react";

import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { FaqList } from "@/components/shared/faq-list";
import { Container, Section, SectionHeading } from "@/components/shared/section";

/**
 * Internal design-system reference. Not linked from anywhere, not in the sitemap,
 * disallowed in robots.txt and marked noindex. Open /style-guide (LTR) and
 * /ar/style-guide (RTL) to review a change against every token and component.
 */
export const metadata: Metadata = {
  title: "Style guide (internal)",
  robots: { index: false, follow: false },
};

const SURFACE_TOKENS = [
  ["background", "bg-background"],
  ["card", "bg-card"],
  ["muted", "bg-muted"],
  ["secondary", "bg-secondary"],
  ["accent", "bg-accent"],
  ["primary", "bg-primary"],
  ["destructive", "bg-destructive"],
  ["success", "bg-success"],
  ["warning", "bg-warning"],
  ["info", "bg-info"],
] as const;

const BRAND_TOKENS = [
  ["brand-blue  #0b3fa8", "bg-brand-blue"],
  ["brand-navy  #0a2f7a", "bg-brand-navy"],
  ["brand-navy-deep  #051a4a", "bg-brand-navy-deep"],
  ["brand-ink  #0b2545", "bg-brand-ink"],
  ["brand-gold  #f4c430", "bg-brand-gold"],
  ["brand-gold-dark  #b8860b", "bg-brand-gold-dark"],
  ["whatsapp  #25d366", "bg-whatsapp"],
] as const;

const BUTTON_VARIANTS = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;
const BUTTON_SIZES = ["xs", "sm", "default", "lg"] as const;

const FAQ_SAMPLE = [
  { q: "What is a design token?", a: "A named value (a color, a size) that components read instead of hard-coding it." },
  { q: "Why a style guide?", a: "One place to see every component in every state before shipping a change." },
];

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-b py-10 last:border-b-0">
      <h2 className="mb-6 font-heading text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function Swatch({ label, className }: { label: string; className: string }) {
  return (
    <div className="space-y-1.5">
      <div className={`h-14 rounded-lg border ${className}`} />
      <p className="whitespace-pre font-mono text-[11px] text-muted-foreground">{label}</p>
    </div>
  );
}

export default async function StyleGuidePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Container width="wide" className="py-10">
      <header className="mb-2 space-y-2">
        <Badge variant="warning">Internal — noindex</Badge>
        <h1 className="font-heading text-3xl font-bold tracking-tight">Style guide</h1>
        <p className="max-w-2xl text-muted-foreground">
          Tokens and components used across the site. Reuse these before creating anything new. Visit{" "}
          <span className="font-mono">/ar/style-guide</span> to check the right-to-left layout.
        </p>
      </header>

      <Block id="color" title="Color tokens">
        <h3 className="mb-3 text-sm font-medium text-muted-foreground">App (admin, student, instructor)</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {SURFACE_TOKENS.map(([label, cls]) => (
            <Swatch key={label} label={label} className={cls} />
          ))}
        </div>
        <h3 className="mb-3 mt-8 text-sm font-medium text-muted-foreground">Brand (public marketing and landing pages)</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {BRAND_TOKENS.map(([label, cls]) => (
            <Swatch key={label} label={label} className={cls} />
          ))}
        </div>
      </Block>

      <Block id="type" title="Typography">
        <div className="space-y-3">
          <p className="font-heading text-4xl font-bold tracking-tight">Heading 1 — 4xl bold</p>
          <p className="font-heading text-3xl font-bold tracking-tight">Heading 2 — 3xl bold</p>
          <p className="font-heading text-xl font-semibold">Heading 3 — xl semibold</p>
          <p className="text-base">Body — base. The quick brown fox jumps over the lazy dog.</p>
          <p className="text-sm text-muted-foreground">Secondary — sm muted. The quick brown fox jumps over the lazy dog.</p>
          <p dir="rtl" lang="ar" className="text-lg">
            نص عربي للتحقق من الخط واتجاه الكتابة — الدبلومة المهنية في جودة الرعاية الصحية
          </p>
        </div>
      </Block>

      <Block id="buttons" title="Buttons — variants × sizes, plus disabled and loading">
        <div className="space-y-5">
          {BUTTON_VARIANTS.map((v) => (
            <div key={v} className="flex flex-wrap items-center gap-3">
              <span className="w-24 font-mono text-xs text-muted-foreground">{v}</span>
              {BUTTON_SIZES.map((s) => (
                <Button key={s} variant={v} size={s}>
                  {s}
                </Button>
              ))}
              <Button variant={v} disabled>
                disabled
              </Button>
              <Button variant={v}>
                <PlusIcon /> with icon
              </Button>
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-3">
            <span className="w-24 font-mono text-xs text-muted-foreground">loading</span>
            <Button disabled>
              <Spinner label="Saving" /> Saving
            </Button>
            <Button variant="outline" size="icon" aria-label="Add">
              <PlusIcon />
            </Button>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Hover, active and keyboard-focus states are live: hover a button, or press Tab to see the focus ring.
        </p>
      </Block>

      <Block id="forms" title="Form fields — default, invalid, disabled">
        <div className="grid max-w-3xl gap-6 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="sg-default">Default</Label>
            <Input id="sg-default" placeholder="you@email.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="sg-invalid">Invalid</Label>
            <Input id="sg-invalid" aria-invalid defaultValue="not-an-email" aria-describedby="sg-invalid-msg" />
            <p id="sg-invalid-msg" className="text-xs text-destructive">
              Enter a valid email address.
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="sg-disabled">Disabled</Label>
            <Input id="sg-disabled" disabled defaultValue="Read only" />
          </div>
        </div>
      </Block>

      <Block id="feedback" title="Badges, alerts, loading and empty states">
        <div className="space-y-8">
          <div className="flex flex-wrap items-center gap-2">
            {(["default", "secondary", "outline", "success", "warning", "info", "destructive"] as const).map((v) => (
              <Badge key={v} variant={v}>
                {v}
              </Badge>
            ))}
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <Alert variant="info" title="Information">
              Your session will be saved automatically.
            </Alert>
            <Alert variant="success" title="Saved">
              Your changes were saved.
            </Alert>
            <Alert variant="warning" title="Check this">
              This course has no price in Saudi riyals yet.
            </Alert>
            <Alert variant="destructive" title="Couldn't save">
              The server did not respond. Try again.
            </Alert>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <span className="flex items-center gap-2 text-sm">
              <Spinner /> Spinner
            </span>
            <div className="w-64 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
          <EmptyState
            icon={<InboxIcon />}
            title="No registrations yet"
            description="New course registrations will appear here as soon as someone signs up."
            action={
              <Button size="sm">
                <PlusIcon /> Add registration
              </Button>
            }
          />
        </div>
      </Block>

      <Block id="cards" title="Cards">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Default card</CardTitle>
              <CardDescription>Surface, hairline border, soft blue-tinted shadow.</CardDescription>
            </CardHeader>
            <CardContent>Content goes here.</CardContent>
          </Card>
          <Card className="card-interactive">
            <CardHeader>
              <CardTitle>Interactive card</CardTitle>
              <CardDescription>Lifts on hover (opt-in with card-interactive).</CardDescription>
            </CardHeader>
            <CardContent>Content goes here.</CardContent>
          </Card>
        </div>
      </Block>

      <Block id="layout" title="Layout — Section, SectionHeading, FaqList">
        <div className="overflow-hidden rounded-xl border">
          <Section width="narrow">
            <SectionHeading title="Frequently asked questions" subtitle="Native accordion; no client JavaScript." />
            <FaqList items={FAQ_SAMPLE} structuredData={false} />
          </Section>
          <Section tone="brand" width="narrow">
            <SectionHeading onDark title="Brand section" subtitle="The navy marketing panel." />
          </Section>
        </div>
      </Block>
    </Container>
  );
}
