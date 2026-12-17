/**
 * The slice of the DAL that client components on public pages (forms, view
 * counters, checkout) are allowed to use.
 *
 * Why this exists: `dal` in `./index` is one object holding every domain
 * namespace. A client component that imports it cannot be tree-shaken, so the
 * browser downloads the whole data layer (~180 KB of admin, finance and LMS
 * services) to submit a contact form. Importing from here ships only the
 * modules listed below.
 *
 * Rule: client components under public routes import `dal` from
 * "@/lib/dal/public", never from "@/lib/dal". Server components are unaffected
 * (the full barrel costs nothing there). A domain a public form needs is added
 * to this list, not reached through the full barrel.
 */
import * as blog from "./blog";
import * as careerHub from "./career-hub";
import * as crm from "./crm";
import * as graduates from "./graduates";
import * as instructorApplications from "./instructor-applications";
import * as authorApplications from "./author-applications";
import * as landing from "./landing";
import * as paymentLinks from "./payment-links";
import * as stripe from "./stripe";

export const dal = { blog, careerHub, crm, graduates, instructorApplications, authorApplications, landing, paymentLinks, stripe };
