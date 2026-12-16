import { applyPath, PRIVACY_PATH, type Job, type Point } from "../jobs.config";
import { CheckIcon, ForwardIcon, JobIcon } from "./icons";
import { JobHeader, SHELL } from "./job-header";
import { AttributionCapture, MobileApplyBar } from "./job-page-client";
import { Mixed } from "./mixed";

const H2 = "m-0 mb-4 text-[clamp(26px,2.7vw,34px)] font-extrabold leading-[1.4] text-[#051A4A]";
const SECTION = "pb-[clamp(36px,4.5vw,56px)]";
const EN = "font-(family-name:--font-jobs-en)";

const BUTTON =
  "box-border inline-flex min-h-14 cursor-pointer items-center justify-center gap-2.5 rounded-full px-8 py-2 text-[18px] leading-[normal] font-bold no-underline outline-offset-4";
const GOLD = `${BUTTON} bg-[#F4C430] px-11 text-[#051A4A] transition-[filter] hover:brightness-95`;

/**
 * A plain anchor on purpose: the application page is served with a header that
 * allows the microphone, which only takes effect on a full page load.
 */
function ApplyLink({
  job,
  isOpen,
  className,
  children,
  id,
}: {
  job: Job;
  isOpen: boolean;
  className: string;
  children: React.ReactNode;
  id?: string;
}) {
  if (!isOpen) {
    return (
      <span id={id} className={`${BUTTON} ${className.includes("w-full") ? "mt-4 w-full" : ""} bg-[#E1E8F3] text-[#051A4A]`}>
        {job.page.closed}
      </span>
    );
  }
  return (
    <a id={id} href={applyPath(job.slug)} className={className}>
      {children}
    </a>
  );
}

function CheckList({ items }: { items: (Point & { before?: string })[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
      {items.map((item) => (
        <li key={item.strong ?? item.text} className="flex gap-3.5 text-[18px] leading-[1.8] text-[#33415E]">
          <CheckIcon className="mt-[5px] text-[#1111D4]" />
          <span>
            {item.strong && (
              <strong className="text-[#051A4A]">
                <Mixed>{item.strong}</Mixed>
              </strong>
            )}
            <Mixed>{item.text}</Mixed>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function JobPage({ job, isOpen, logo }: { job: Job; isOpen: boolean; logo: string }) {
  const p = job.page;
  return (
    <div className="bg-white">
      <AttributionCapture />
      <JobHeader logo={logo}>
        <span className="text-[17px] font-bold text-[#0B3FA8]">
          <Mixed>{p.headerLabel}</Mixed>
        </span>
      </JobHeader>

      <main>
        <section className="bg-[#051A4A] text-white">
          <div className={`${SHELL} py-[clamp(36px,4.6vw,64px)]`}>
            <p className="m-0 mb-3.5 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-[17px] font-semibold">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F4C430] px-[18px] py-1.5 text-[17px] font-extrabold text-[#051A4A]">
                <span dir="ltr" className={EN}>
                  {job.type}
                </span>
                <span>
                  <Mixed>{p.badgeNote}</Mixed>
                </span>
              </span>
              <span>
                <Mixed>{p.availableNow}</Mixed>
              </span>
            </p>
            <h1 className="m-0">
              <span
                dir="ltr"
                lang="en"
                className={`${EN} block text-right text-[clamp(38px,5.6vw,74px)] leading-[1.12] font-extrabold tracking-[-0.02em]`}
              >
                {job.title}
              </span>
              <span className="mt-2.5 block text-[clamp(21px,2.3vw,29px)] leading-normal font-bold text-[#D3DDF3]">
                <Mixed>{p.titleAr}</Mixed>
              </span>
            </h1>
            <ul className="mx-0 mt-7 mb-8 flex list-none flex-wrap gap-x-9 gap-y-3.5 p-0">
              {p.facts.map((fact) => (
                <li key={fact.text} className="flex items-center gap-2.5 text-[18px] leading-normal font-semibold">
                  <JobIcon name={fact.icon} className="text-[#F4C430]" />
                  <span>
                    <Mixed>{fact.text}</Mixed>
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3.5">
              <ApplyLink job={job} isOpen={isOpen} id="job-apply-top" className={GOLD}>
                {p.applyCta} <ForwardIcon />
              </ApplyLink>
              {isOpen && (
                <span className="text-[16px] text-[#D3DDF3]">
                  <Mixed>{p.applyNote}</Mixed>
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Row-reverse puts the card on the left here, and first when the columns stack. */}
        <div
          className={`${SHELL} flex flex-row-reverse flex-wrap items-start gap-x-[clamp(40px,5vw,72px)] gap-y-10 pt-[clamp(32px,4.5vw,60px)]`}
        >
          <aside
            aria-label={p.summaryTitle}
            className="box-border min-w-0 flex-[1_1_310px] rounded-[20px] border-[1.5px] border-[#CBD6EA] bg-[#F8FAFE] p-[clamp(22px,2.4vw,30px)] min-[920px]:sticky min-[920px]:top-6"
          >
            <h2 className="m-0 mb-3.5 text-[22px] font-extrabold text-[#051A4A]">{p.summaryTitle}</h2>
            <dl className="m-0">
              {p.summary.map((row) => (
                <div key={row.term} className="flex gap-3.5 border-t border-[#E1E8F3] py-3.5">
                  <JobIcon name={row.icon} className="text-[#1111D4]" />
                  <div>
                    <dt className="text-[15px] leading-normal text-[#52607A]">
                      <Mixed>{row.term}</Mixed>
                    </dt>
                    <dd className="m-0 text-[17px] leading-[1.6] font-bold text-[#051A4A]">
                      <Mixed>{row.value}</Mixed>
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            <ApplyLink
              job={job}
              isOpen={isOpen}
              className={`${BUTTON} mt-4 w-full bg-[#1111D4] text-white transition-[filter] hover:brightness-110`}
            >
              {p.applyShort}
            </ApplyLink>
          </aside>

          <div className="min-w-0 flex-[2.1_1_500px]">
            <section id="about" className={SECTION}>
              <h2 className={H2}>{p.about.title}</h2>
              {p.about.paragraphs.map((para, i) => (
                <p key={para.text} className={`m-0 text-[18px] leading-[1.9] text-[#33415E] ${i ? "mt-3" : ""}`}>
                  {para.before && <Mixed>{para.before}</Mixed>}
                  {para.strong && (
                    <strong className="text-[#051A4A]">
                      <Mixed>{para.strong}</Mixed>
                    </strong>
                  )}
                  <Mixed>{para.text}</Mixed>
                </p>
              ))}
            </section>
            <section id="tasks" className={SECTION}>
              <h2 className={H2}>{p.tasks.title}</h2>
              <CheckList items={p.tasks.items} />
            </section>
            <section id="reqs" className={SECTION}>
              <h2 className={H2}>{p.requirements.title}</h2>
              <CheckList items={p.requirements.items} />
              <h3 className="mx-0 mt-7 mb-3 text-[21px] font-extrabold text-[#051A4A]">{p.requirements.plusTitle}</h3>
              <CheckList items={p.requirements.plus} />
            </section>
          </div>
        </div>

        <div className="bg-[#F2F5FB]">
          <div className={`${SHELL} pt-[clamp(44px,5vw,72px)] pb-[clamp(8px,1.5vw,20px)]`}>
            <section id="benefits" className={SECTION}>
              <h2 className={H2}>{p.benefits.title}</h2>
              <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,290px),1fr))] gap-x-9 gap-y-[26px] p-0">
                {p.benefits.items.map((b) => (
                  <li key={b.title} className="flex gap-4">
                    <JobIcon name={b.icon} size={30} className="text-[#1111D4]" />
                    <div>
                      <h3 className="m-0 text-[19px] leading-normal font-bold text-[#051A4A]">
                        <Mixed>{b.title}</Mixed>
                      </h3>
                      <p className="m-0 mt-0.5 text-[17px] leading-[1.75] text-[#475569]">
                        <Mixed>{b.text}</Mixed>
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <div className={`${SHELL} flex flex-wrap gap-x-[clamp(40px,5vw,72px)] pt-[clamp(44px,5vw,72px)]`}>
          <div className="min-w-0 flex-[1_1_440px]">
            <section id="programs" className={SECTION}>
              <h2 className={H2}>
                <Mixed>{p.programs.title}</Mixed>
              </h2>
              <ul className="m-0 list-none border-b border-[#D3DCEC] p-0">
                {p.programs.items.map((program) => (
                  <li
                    key={program.name}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-[#D3DCEC] py-3.5"
                  >
                    <span dir="ltr" lang="en" className={`${EN} text-[19px] leading-[1.6] font-bold text-[#051A4A]`}>
                      {program.name}
                    </span>
                    <span className="text-[17px] leading-[1.7] text-[#475569]">
                      <Mixed>{program.audience}</Mixed>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <div className="min-w-0 flex-[1_1_440px]">
            <section id="example" className={SECTION}>
              <h2 className={H2}>{p.example.title}</h2>
              <figure className="m-0">
                <div className="box-border flex flex-col gap-3 rounded-[20px] border-[1.5px] border-[#CBD6EA] bg-white p-[clamp(18px,2.4vw,28px)]">
                  <p className="m-0 mb-1 border-b border-[#E1E8F3] pb-3 text-[16px] font-bold text-[#051A4A]">
                    <Mixed>{p.example.persona}</Mixed>
                  </p>
                  {p.example.chat.map((line) => (
                    <p
                      key={line.text}
                      className={`m-0 box-border max-w-[84%] px-[18px] py-3 text-[16px] leading-[1.75] ${
                        line.from === "client"
                          ? "self-start rounded-[18px_18px_4px_18px] bg-[#EAF0FA] text-[#051A4A]"
                          : "self-end rounded-[18px_18px_18px_4px] bg-[#1111D4] text-white"
                      }`}
                    >
                      <Mixed>{line.text}</Mixed>
                    </p>
                  ))}
                </div>
                <figcaption className="mt-3 text-[17px] leading-[1.7] text-[#475569]">
                  <Mixed>{p.example.caption}</Mixed>
                </figcaption>
              </figure>
            </section>
          </div>
        </div>

        <div className={SHELL}>
          <section id="steps" className={SECTION}>
            <h2 className={H2}>{p.steps.title}</h2>
            <ol className="m-0 flex list-none flex-wrap gap-x-7 gap-y-6 p-0">
              {p.steps.items.map((step) => (
                <li key={step.title} className="flex-[1_1_200px] border-t-[3px] border-[#F4C430] pt-4">
                  <h3 className="m-0 text-[19px] leading-normal font-bold text-[#051A4A]">
                    <Mixed>{step.title}</Mixed>
                  </h3>
                  <p className="m-0 mt-0.5 text-[17px] leading-[1.75] text-[#475569]">
                    <Mixed>{step.text}</Mixed>
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className="bg-[#051A4A] text-white">
          <div
            className={`${SHELL} flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-[clamp(36px,4.5vw,56px)]`}
          >
            <div className="min-w-0 flex-[1_1_420px]">
              <h2 className="m-0 text-[clamp(26px,3vw,38px)] leading-[1.4] font-extrabold text-balance">
                <Mixed>{p.banner.title}</Mixed>
              </h2>
              <p className="m-0 mt-1.5 text-[18px] leading-[1.8] text-[#D3DDF3]">
                <Mixed>{p.banner.text}</Mixed>
              </p>
            </div>
            <ApplyLink job={job} isOpen={isOpen} className={GOLD}>
              {p.applyCta} <ForwardIcon />
            </ApplyLink>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E1E8F3]">
        <div
          className={`${SHELL} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-[18px] text-[15px] text-[#52607A]`}
        >
          <span>
            <Mixed>{p.footer.rights}</Mixed>
          </span>
          <a href={PRIVACY_PATH} className="flex min-h-11 items-center text-[#0B3FA8] underline">
            {p.footer.privacy}
          </a>
        </div>
      </footer>

      {isOpen && (
        <MobileApplyBar watch="job-apply-top" href={applyPath(job.slug)} type={job.type} note={p.mobileBar} cta={p.applyShort} />
      )}
    </div>
  );
}
