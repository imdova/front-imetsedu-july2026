import { SmartImage } from "@/components/shared/smart-image";

/** The containing width of the job pages: 1184px including its own side padding. */
export const SHELL = "mx-auto box-border max-w-[1184px] px-[clamp(20px,4vw,32px)]";

/** The simple header: the school's logo and one item, no site navigation. */
export function JobHeader({ logo, children }: { logo: string; children: React.ReactNode }) {
  return (
    <header className="border-b border-[#E1E8F3] bg-white">
      <div className={`${SHELL} flex min-h-[76px] items-center justify-between gap-4`}>
        {/* A full page load, so the site's own shell and headers apply there. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/ar" className="flex">
          <SmartImage
            src={logo}
            alt="IMETS Medical School"
            width={134}
            height={48}
            sizes="134px"
            priority
            className="h-12 w-[134px] object-contain"
          />
        </a>
        {children}
      </div>
    </header>
  );
}
