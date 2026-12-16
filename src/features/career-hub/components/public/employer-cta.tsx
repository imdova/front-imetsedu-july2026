import { ArrowRight, Building2 } from "lucide-react";

import { inlineText } from "@/i18n/inline-text";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export function EmployerCta({ locale }: { locale: string }) {
  const tr = inlineText(locale);

  return (
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-sky-600 p-8 text-primary-foreground shadow-xl shadow-primary/10 sm:p-10">
          <div aria-hidden="true" className="absolute -end-16 -top-20 -z-10 size-72 rounded-full bg-white/10 blur-2xl" />
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <Building2 className="size-7" />
              <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                {tr("Hiring healthcare professionals?", "تبحث عن كوادر صحية؟")}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/85">
                {tr(
                  "Tell us about the role. Once verified, we list it here and match it to IMETS graduates with the right profession and training.",
                  "أخبرنا عن الوظيفة. بعد التحقق ننشرها هنا ونطابقها مع خريجي IMETS أصحاب المهنة والتدريب المناسبين.",
                )}
              </p>
            </div>
            <Button size="lg" variant="secondary" className="gap-2" asChild>
              <Link href="/careers/post-a-job">
                {tr("Share a vacancy", "أرسل وظيفة")}
                <ArrowRight className="size-4 rtl:rotate-180" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
  );
}
