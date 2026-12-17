import { Montserrat } from "next/font/google";

/** Display face of the graduate join page (headings + the card artwork). Arabic falls back to Cairo via the font stack. */
export const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});
