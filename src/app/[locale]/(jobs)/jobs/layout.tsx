import { Plus_Jakarta_Sans } from "next/font/google";

// Its own instance: the site's heading font stops at weight 700 and these pages use 800.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jobs-en",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

/**
 * The job pages have their own shell, not the marketing one. Arabic is Cairo,
 * headings included: the site's heading rule would otherwise pick its own stack.
 */
export default function JobsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${jakarta.variable} min-h-screen text-right font-(family-name:--font-arabic) leading-[normal] text-[#24324F] [color-scheme:light] [font-feature-settings:normal] [&_:is(h1,h2,h3,h4)]:font-[family-name:var(--font-arabic),sans-serif] [&_:is(h1,h2,h3,h4)]:tracking-normal`}
    >
      {children}
    </div>
  );
}
