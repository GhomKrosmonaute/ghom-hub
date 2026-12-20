import type { Cv } from "@ghom/content";
import type { Locale } from "@ghom/core";
import type { ReactNode } from "react";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** Single column, system font, no decoration: what applicant tracking systems parse reliably. */
export function CvPrint({ t, locale }: { t: Cv; locale: Locale }) {
  const colon = locale === "fr" ? " : " : ": ";
  return (
    <article className="cv-print hidden print:block">
      <h1>{t.plainName}</h1>
      <p className="cv-print-headline">{t.headline}</p>
      <p>{t.location}</p>
      <p>
        {t.contact.map((c, i) => (
          <span key={c.href}>
            {i > 0 && " | "}
            <a href={c.href}>{c.label}</a>
          </span>
        ))}
      </p>

      <Section title={t.ui.profile}>
        <p>{t.summary}</p>
      </Section>

      <Section title={t.ui.skills}>
        {t.skills.map((g) => (
          <p key={g.group}>
            <strong>{g.group}</strong>
            {colon + g.items.join(", ")}
          </p>
        ))}
      </Section>

      <Section title={t.ui.experience}>
        {t.experience.map((e) => (
          <div key={`${e.org}${e.title}`} className="cv-print-entry">
            <h3>{`${e.title}, ${e.org}`}</h3>
            <p className="cv-print-meta">{`${e.period} | ${e.meta}`}</p>
            <ul>
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section title={t.ui.education}>
        {t.education.map((e) => (
          <p key={e.title}>
            <strong>{e.title}</strong>
            {`, ${e.org} | ${e.period}`}
          </p>
        ))}
      </Section>

      <Section title={t.ui.certifications}>
        {t.certifications.map((c) => (
          <p key={c}>{c}</p>
        ))}
      </Section>

      <Section title={t.ui.highlights}>
        <ul>
          {t.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </Section>

      <Section title={t.ui.interests}>
        <p>{t.interests.join(", ")}</p>
      </Section>
    </article>
  );
}
