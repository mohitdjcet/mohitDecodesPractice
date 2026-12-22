"use client";

import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCode,
  FiFolder,
  FiGithub,
  FiGlobe,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiUser,
} from "react-icons/fi";
import { RESUME_ACCENTS, SECTION_LABELS } from "@/lib/resumeDefaults";

function toLines(text) {
  return String(text || "")
    .split(/\r?\n/)
    .map((l) => l.replace(/^[•*-]\s*/, "").trim())
    .filter(Boolean);
}

function getInitials(name) {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "MD";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getSkillTokens(skills) {
  return [skills?.languages, skills?.frameworks, skills?.databases, skills?.tools]
    .filter(Boolean)
    .join(",")
    .split(/[,·\n|]+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

const SECTION_ICONS = {
  summary: FiUser,
  experience: FiBriefcase,
  projects: FiFolder,
  skills: FiCode,
  education: FiBookOpen,
  achievements: FiAward,
};

export default function ResumePreviewSheet({
  resume,
  templateId = "novo-tech",
  accentId = "teal",
  fontStyle = "sans",
  density = "balanced",
  sectionOrder = [],
  hiddenSections = {},
}) {
  const accent =
    RESUME_ACCENTS.find((a) => a.id === accentId)?.hex || "#2d8a8a";
  const secondaryGold = "#d99b26";
  const darkSlate = "#1e2d3d";

  const p = resume?.personal || {};
  const skills = resume?.skills || {};
  const experience = resume?.experience || [];
  const projects = resume?.projects || [];
  const education = resume?.education || [];
  const achievements = resume?.achievements || [];

  const isSerif = fontStyle === "serif";
  const fontClass = isSerif ? "font-serif" : "font-sans";

  const padClass =
    density === "compact"
      ? "p-4 sm:p-5 text-[10.5px] leading-[1.36]"
      : density === "spacious"
      ? "p-6 sm:p-7 text-[12px] leading-[1.52]"
      : "p-5 sm:p-6 text-[11px] leading-[1.44]";

  const secGap =
    density === "compact"
      ? "space-y-2.5"
      : density === "spacious"
      ? "space-y-4.5"
      : "space-y-3.5";

  const contacts = [
    { icon: FiMail, val: p.email },
    { icon: FiPhone, val: p.phone },
    { icon: FiMapPin, val: p.location },
    { icon: FiLinkedin, val: p.linkedin },
    { icon: FiGithub, val: p.github },
    { icon: FiGlobe, val: p.website },
  ].filter((c) => c.val && c.val.trim().length > 0);

  const hasTimeline = [
    "novo-tech",
    "modern-indigo",
    "sidebar-two-col",
    "novo-functional",
    "compact-mono",
  ].includes(templateId);

  const hasCircleIconBadge = [
    "novo-tech",
    "sidebar-two-col",
    "compact-mono",
  ].includes(templateId);

  function renderHeading(secKey, customTitle) {
    const title = customTitle || SECTION_LABELS[secKey] || secKey;
    const Icon = SECTION_ICONS[secKey] || FiCode;

    if (templateId === "minimal-academic") {
      return (
        <h2 className="border-y-2 border-[#1e293b]/80 py-0.5 mb-2 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#0f172a]">
          {title}
        </h2>
      );
    }

    if (templateId === "classic-serif") {
      return (
        <h2
          className="text-[11.5px] font-extrabold uppercase tracking-[0.09em] mb-1.5"
          style={{ color: accent }}
        >
          {title}
        </h2>
      );
    }

    if (hasCircleIconBadge) {
      return (
        <h2 className="flex items-center gap-2 mb-2 text-[11.5px] font-extrabold uppercase tracking-[0.07em] text-[#1e2d3d]">
          <span
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
            style={{ backgroundColor: accent }}
          >
            <Icon className="h-2.5 w-2.5" />
          </span>
          <span>{title}</span>
        </h2>
      );
    }

    return (
      <h2
        className="text-[11.5px] font-extrabold uppercase tracking-[0.07em] pb-1 mb-2 border-b-2"
        style={{ color: accent, borderColor: accent }}
      >
        {title}
      </h2>
    );
  }

  function renderSkillSectionContent(inDarkSidebar = false) {
    const skillRows = [
      ["Languages", skills.languages],
      ["Frameworks & UI", skills.frameworks],
      ["Databases & Cloud", skills.databases],
      ["Tools", skills.tools],
    ].filter(([, v]) => v && v.trim().length > 0);
    if (skillRows.length === 0) return null;

    const flatTokens = getSkillTokens(skills);

    if (inDarkSidebar) {
      return (
        <div className="flex flex-wrap gap-1.5">
          {flatTokens.slice(0, 18).map((tok, i) => (
            <span
              key={`${tok}-${i}`}
              className="rounded-md border border-white/25 bg-white/12 px-2 py-0.5 text-[9.5px] font-semibold text-white"
            >
              {tok}
            </span>
          ))}
        </div>
      );
    }

    if (templateId === "teal-header") {
      // Novo Creative: Dark rounded slate skill pills
      return (
        <div className="flex flex-wrap gap-1.5">
          {flatTokens.slice(0, 20).map((tok, i) => (
            <span
              key={`${tok}-${i}`}
              className="rounded-md px-2 py-0.5 text-[9.5px] font-semibold text-white"
              style={{ backgroundColor: darkSlate }}
            >
              {tok}
            </span>
          ))}
        </div>
      );
    }

    if (templateId === "novo-functional") {
      // Novo Functional: Soft sky-blue pill tags
      return (
        <div className="flex flex-wrap gap-1.5">
          {flatTokens.slice(0, 20).map((tok, i) => (
            <span
              key={`${tok}-${i}`}
              className="rounded-full px-2.5 py-0.5 text-[9.5px] font-semibold"
              style={{ backgroundColor: `${accent}1a`, color: accent }}
            >
              {tok}
            </span>
          ))}
        </div>
      );
    }

    if (templateId === "compact-mono" || templateId === "classic-serif") {
      // Novo IT / Executive crisp bordered pill tags + categorized summary
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {flatTokens.slice(0, 18).map((tok, i) => (
              <span
                key={`${tok}-${i}`}
                className="rounded border border-[#cbd5e1] bg-[#f8fafc] px-2 py-0.5 text-[9.5px] font-semibold text-[#1e293b]"
              >
                {tok}
              </span>
            ))}
          </div>
          {templateId === "classic-serif" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5 text-[10px] text-[#475569]">
              {skillRows.map(([k, v]) => (
                <div key={k}>
                  <strong className="text-[#0f172a]">{k}: </strong>
                  <span>{v}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    // Novo Tech / Modern / College: Clean categorized rows
    return (
      <div className="space-y-1.5 text-[#334155]">
        {skillRows.map(([k, v]) => (
          <div key={k}>
            <strong className="text-[#0f172a] block text-[10px] uppercase tracking-wide">
              {k}
            </strong>
            <span className="text-[10.5px] text-[#334155]">{v}</span>
          </div>
        ))}
      </div>
    );
  }

  function renderTimelineItem(children, key) {
    if (!hasTimeline) {
      return (
        <div key={key} className="break-inside-avoid space-y-0.5">
          {children}
        </div>
      );
    }
    return (
      <div
        key={key}
        className="relative pl-4 border-l-2 border-[#e2e8f0] break-inside-avoid space-y-0.5"
      >
        <span
          className="absolute -left-[5px] top-1 h-2 w-2 rounded-full border-2 bg-white"
          style={{ borderColor: templateId === "novo-tech" ? secondaryGold : accent }}
        />
        {children}
      </div>
    );
  }

  function renderSectionBody(secKey) {
    if (hiddenSections?.[secKey]) return null;

    if (secKey === "summary" && p.summary?.trim()) {
      return (
        <section key="summary" className="break-inside-avoid">
          {renderHeading("summary")}
          <p className="text-[#334155] whitespace-pre-line">{p.summary}</p>
        </section>
      );
    }

    if (
      secKey === "experience" &&
      experience.some((e) => e.company?.trim() || e.role?.trim())
    ) {
      return (
        <section key="experience" className="space-y-2.5">
          {renderHeading("experience")}
          <div className="space-y-2.5">
            {experience.map((exp) => {
              if (!exp.company?.trim() && !exp.role?.trim()) return null;
              const bullets = toLines(exp.bullets);
              return renderTimelineItem(
                <>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <div className="font-bold text-[#0f172a] text-[11.5px]">
                      {exp.role || "Role"}
                    </div>
                    {exp.period && (
                      <div
                        className="text-[10px] font-semibold italic"
                        style={{ color: accent }}
                      >
                        {exp.period}
                      </div>
                    )}
                  </div>
                  {(exp.company || exp.location) && (
                    <div className="flex flex-wrap items-center justify-between text-[10.5px] font-semibold text-[#334155]">
                      <span>{exp.company}</span>
                      <span className="font-normal text-[#64748b]">{exp.location}</span>
                    </div>
                  )}
                  {exp.tech?.trim() && (
                    <p className="font-mono text-[9.5px] text-[#64748b]">{exp.tech}</p>
                  )}
                  {bullets.length > 0 && (
                    <ul
                      className={`mt-1 space-y-0.5 text-[#334155] ${
                        templateId === "classic-serif" ? "list-none pl-0" : "list-disc pl-3.5"
                      }`}
                    >
                      {bullets.map((b, i) => (
                        <li key={i} className="leading-[1.38]">
                          {templateId === "classic-serif" ? `– ${b}` : b}
                        </li>
                      ))}
                    </ul>
                  )}
                </>,
                exp.id
              );
            })}
          </div>
        </section>
      );
    }

    if (secKey === "projects" && projects.some((pr) => pr.title?.trim())) {
      return (
        <section key="projects" className="space-y-2.5">
          {renderHeading("projects")}
          <div className="space-y-2">
            {projects.map((pr) => {
              if (!pr.title?.trim()) return null;
              const bullets = toLines(pr.bullets);
              return renderTimelineItem(
                <>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <div className="font-bold text-[#0f172a]">
                      {pr.title}
                      {(pr.liveUrl || pr.repoUrl) && (
                        <span className="ml-1.5 text-[9.5px] font-normal text-[#64748b]">
                          {[pr.liveUrl, pr.repoUrl].filter(Boolean).join(" · ")}
                        </span>
                      )}
                    </div>
                    {pr.period && (
                      <span className="text-[10px] font-semibold" style={{ color: accent }}>
                        {pr.period}
                      </span>
                    )}
                  </div>
                  {pr.tech?.trim() && (
                    <p className="font-mono text-[9.5px] text-[#64748b]">{pr.tech}</p>
                  )}
                  {bullets.length > 0 && (
                    <ul className="list-disc pl-3.5 mt-0.5 space-y-0.5 text-[#334155]">
                      {bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}
                </>,
                pr.id
              );
            })}
          </div>
        </section>
      );
    }

    if (secKey === "skills") {
      const content = renderSkillSectionContent(false);
      if (!content) return null;
      return (
        <section key="skills" className="break-inside-avoid">
          {renderHeading("skills")}
          {content}
        </section>
      );
    }

    if (
      secKey === "education" &&
      education.some((ed) => ed.school?.trim() || ed.degree?.trim())
    ) {
      return (
        <section key="education" className="space-y-2 break-inside-avoid">
          {renderHeading("education")}
          <div className="space-y-1.5">
            {education.map((ed) =>
              ed.school?.trim() || ed.degree?.trim() ? (
                <div key={ed.id} className="space-y-0.5">
                  <div className="font-bold text-[#0f172a]">{ed.degree || "Degree"}</div>
                  <div className="flex flex-wrap justify-between gap-x-2 text-[10px] text-[#475569]">
                    <span>{ed.school}</span>
                    <span>{[ed.period, ed.score].filter(Boolean).join(" · ")}</span>
                  </div>
                </div>
              ) : null
            )}
          </div>
        </section>
      );
    }

    if (secKey === "achievements" && achievements.some((a) => a.title?.trim())) {
      return (
        <section key="achievements" className="space-y-1.5 break-inside-avoid">
          {renderHeading("achievements")}
          <div className="space-y-1">
            {achievements.map((a) =>
              a.title?.trim() ? (
                <div key={a.id} className="text-[#334155]">
                  <strong className="text-[#0f172a]">{a.title}</strong>
                  {a.date ? (
                    <span className="text-[10px] ml-1" style={{ color: accent }}>
                      ({a.date})
                    </span>
                  ) : null}
                  {a.detail ? <div className="text-[10px] text-[#475569]">{a.detail}</div> : null}
                </div>
              ) : null
            )}
          </div>
        </section>
      );
    }

    return null;
  }

  // 1. NOVO TECH SPLIT: Split rounded header cards + centered gold dot + soft tinted right column
  if (templateId === "novo-tech") {
    const leftKeys = sectionOrder.filter((k) => k === "experience" || k === "projects");
    const rightKeys = sectionOrder.filter(
      (k) => k === "skills" || k === "education" || k === "achievements"
    );

    return (
      <div
        id="resume-print-sheet"
        className={`print-only-sheet bg-white text-[#111827] shadow-lg border border-[#e2e8f0] ${fontClass} ${padClass} min-h-[960px]`}
      >
        {/* Split Card Header */}
        <div className="relative grid grid-cols-12 gap-3 mb-4">
          <div
            className="col-span-8 rounded-xl bg-[#f4f7fa] p-4 border-l-4 flex flex-col justify-center"
            style={{ borderLeftColor: accent }}
          >
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1e2d3d]">
              {p.fullName || "Your Name"}
            </h1>
            {p.headline && (
              <p className="text-[11px] font-bold mt-0.5" style={{ color: accent }}>
                {p.headline}
              </p>
            )}
            {!hiddenSections?.summary && p.summary?.trim() && (
              <p className="mt-2 text-[10.5px] text-[#334155] leading-[1.42]">
                {p.summary}
              </p>
            )}
          </div>

          <div
            className="col-span-4 rounded-xl p-4 text-white flex flex-col justify-center space-y-1.5"
            style={{ backgroundColor: darkSlate }}
          >
            {contacts.map((c, idx) => {
              const Icon = c.icon;
              return (
                <div key={idx} className="flex items-start gap-2 text-[9.5px] text-white/90 break-all">
                  <Icon className="h-3 w-3 mt-0.5 shrink-0" style={{ color: secondaryGold }} />
                  <span>{c.val}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Body Grid: Left Main + Right Soft Tinted Card */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className={`col-span-7 ${secGap}`}>
            {leftKeys.map((k) => renderSectionBody(k))}
          </div>
          <div
            className={`col-span-5 rounded-xl p-4 ${secGap}`}
            style={{ backgroundColor: "#edf3f8" }}
          >
            {rightKeys.map((k) => renderSectionBody(k))}
          </div>
        </div>
      </div>
    );
  }

  // 2. NOVO CREATIVE BANNER: Dark full-bleed header + Ice-Blue horizontal contact bar + 2-Col body
  if (templateId === "teal-header") {
    const leftKeys = sectionOrder.filter((k) => k === "experience" || k === "projects");
    const rightKeys = sectionOrder.filter(
      (k) => k === "skills" || k === "education" || k === "achievements"
    );

    return (
      <div
        id="resume-print-sheet"
        className={`print-only-sheet bg-white text-[#111827] shadow-lg border border-[#e2e8f0] ${fontClass} min-h-[960px]`}
      >
        <header
          className="px-6 py-5 text-white flex items-start gap-4"
          style={{ backgroundColor: darkSlate }}
        >
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 text-lg font-extrabold text-white"
            style={{ borderColor: accent, backgroundColor: `${accent}33` }}
          >
            {getInitials(p.fullName)}
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl font-extrabold tracking-tight">
              {p.fullName || "Your Name"}
            </h1>
            {p.headline && (
              <p className="text-xs font-semibold mt-0.5" style={{ color: "#93c5fd" }}>
                {p.headline}
              </p>
            )}
            {!hiddenSections?.summary && p.summary?.trim() && (
              <p className="mt-1.5 text-[10.5px] text-white/85 leading-[1.42]">
                {p.summary}
              </p>
            )}
          </div>
        </header>

        {contacts.length > 0 && (
          <div
            className="px-6 py-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] font-medium text-[#1e2d3d]"
            style={{ backgroundColor: "#e6eef5" }}
          >
            {contacts.map((c, idx) => {
              const Icon = c.icon;
              return (
                <span key={idx} className="inline-flex items-center gap-1.5">
                  <Icon className="h-3 w-3 shrink-0" style={{ color: accent }} />
                  <span>{c.val}</span>
                </span>
              );
            })}
          </div>
        )}

        <div className={`grid grid-cols-12 gap-5 ${padClass}`}>
          <div className={`col-span-7 ${secGap}`}>{leftKeys.map((k) => renderSectionBody(k))}</div>
          <div className={`col-span-5 ${secGap}`}>{rightKeys.map((k) => renderSectionBody(k))}</div>
        </div>
      </div>
    );
  }

  // 3. NOVO SKILL-BASED: Full-height Navy/Accent Left Sidebar + White Main
  if (templateId === "sidebar-two-col") {
    const mainKeys = sectionOrder.filter((k) => k !== "skills" && k !== "education");
    return (
      <div
        id="resume-print-sheet"
        className={`print-only-sheet bg-white text-[#111827] shadow-lg border border-[#e2e8f0] ${fontClass} min-h-[960px] grid grid-cols-12`}
      >
        <aside
          className="col-span-4 p-5 text-white space-y-4"
          style={{ backgroundColor: accentId === "slate" ? darkSlate : accent }}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-white/40 bg-white/15 font-extrabold text-sm">
              {getInitials(p.fullName)}
            </div>
            <div className="min-w-0">
              <h1 className="text-lg font-extrabold leading-tight">
                {p.fullName || "Your Name"}
              </h1>
              {p.headline && (
                <p className="mt-0.5 text-[10px] text-white/85 font-medium">{p.headline}</p>
              )}
            </div>
          </div>

          {contacts.length > 0 && (
            <div className="space-y-1.5 text-[10px] text-white/90 border-t border-white/20 pt-3 break-all">
              <p className="font-bold uppercase tracking-wider text-[9.5px] text-white/75 mb-1">
                Contact
              </p>
              {contacts.map((c, idx) => {
                const Icon = c.icon;
                return (
                  <div key={idx} className="flex items-start gap-1.5">
                    <Icon className="h-3 w-3 mt-0.5 shrink-0 text-white/75" />
                    <span>{c.val}</span>
                  </div>
                );
              })}
            </div>
          )}

          {!hiddenSections?.skills && (
            <div className="space-y-2 border-t border-white/20 pt-3">
              <p className="font-bold uppercase tracking-wider text-[9.5px] text-white/75">
                Core Skills
              </p>
              {renderSkillSectionContent(true)}
            </div>
          )}

          {!hiddenSections?.education &&
            education.some((ed) => ed.school?.trim() || ed.degree?.trim()) && (
              <div className="space-y-2 text-[10px] text-white/90 border-t border-white/20 pt-3">
                <p className="font-bold uppercase tracking-wider text-[9.5px] text-white/75">
                  Education
                </p>
                {education.map((ed) =>
                  ed.school || ed.degree ? (
                    <div key={ed.id} className="space-y-0.5">
                      <strong className="text-white block">{ed.degree}</strong>
                      <div className="text-white/85">{ed.school}</div>
                      <div className="text-white/70 text-[9.5px]">
                        {[ed.period, ed.score].filter(Boolean).join(" · ")}
                      </div>
                    </div>
                  ) : null
                )}
              </div>
            )}
        </aside>

        <div className={`col-span-8 ${padClass} ${secGap}`}>
          {mainKeys.map((k) => renderSectionBody(k))}
        </div>
      </div>
    );
  }

  // 4. NOVO FUNCTIONAL CONTRAST: Left White Sidebar w/ Sky-Blue Skill Pills + Top-Right Steel Banner Card
  if (templateId === "novo-functional") {
    const rightBody = sectionOrder.filter(
      (k) => k === "projects" || k === "experience" || k === "achievements"
    );
    return (
      <div
        id="resume-print-sheet"
        className={`print-only-sheet bg-white text-[#111827] shadow-lg border border-[#e2e8f0] ${fontClass} ${padClass} min-h-[960px]`}
      >
        <div className="grid grid-cols-12 gap-5 items-start">
          {/* Left Column */}
          <aside className="col-span-4 space-y-4">
            <div className="flex flex-col items-start gap-2 border-b border-[#e2e8f0] pb-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl text-white font-extrabold text-base"
                style={{ backgroundColor: accent }}
              >
                {getInitials(p.fullName)}
              </div>
              <div className="space-y-1 text-[10px] text-[#334155] break-all">
                {contacts.map((c, idx) => {
                  const Icon = c.icon;
                  return (
                    <div key={idx} className="flex items-start gap-1.5">
                      <Icon className="h-3 w-3 mt-0.5 shrink-0" style={{ color: accent }} />
                      <span>{c.val}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {renderSectionBody("skills")}
            {renderSectionBody("education")}
          </aside>

          {/* Right Column */}
          <div className={`col-span-8 ${secGap}`}>
            <header
              className="rounded-2xl p-4 text-white"
              style={{ backgroundColor: accent }}
            >
              <h1 className="text-xl font-extrabold leading-tight">
                {p.fullName || "Your Name"}
              </h1>
              {p.headline && (
                <p className="text-[11px] text-white/90 font-medium mt-0.5">{p.headline}</p>
              )}
              {!hiddenSections?.summary && p.summary?.trim() && (
                <p className="mt-2 text-[10px] text-white/90 leading-[1.4]">
                  {p.summary}
                </p>
              )}
            </header>

            {rightBody.map((k) => renderSectionBody(k))}
          </div>
        </div>
      </div>
    );
  }

  // 5. NOVO MODERN TIMELINE & NOVO COLLEGE ACADEMIC: Clean Header w/ Vertical Divider + 50/50 2-Col Body
  if (templateId === "modern-indigo" || templateId === "minimal-academic") {
    const isCollege = templateId === "minimal-academic";
    const leftCols = isCollege
      ? sectionOrder.filter((k) => k === "experience" || k === "projects")
      : sectionOrder.filter((k) => k === "experience" || k === "achievements");
    const rightCols = isCollege
      ? sectionOrder.filter((k) => k === "education" || k === "skills" || k === "achievements")
      : sectionOrder.filter((k) => k === "skills" || k === "projects" || k === "education");

    return (
      <div
        id="resume-print-sheet"
        className={`print-only-sheet bg-white text-[#111827] shadow-lg border border-[#e2e8f0] ${fontClass} ${padClass} min-h-[960px]`}
      >
        <header className="grid grid-cols-12 gap-4 items-center pb-3 mb-3 border-b border-[#cbd5e1]">
          <div className="col-span-7 flex items-center gap-3 pr-3 border-r border-[#cbd5e1]">
            {!isCollege && (
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 font-extrabold text-sm"
                style={{ borderColor: accent, color: accent, backgroundColor: `${accent}12` }}
              >
                {getInitials(p.fullName)}
              </div>
            )}
            <div className="min-w-0">
              <h1
                className="text-xl sm:text-2xl font-extrabold tracking-tight"
                style={{ color: isCollege ? "#0f172a" : accent }}
              >
                {p.fullName || "Your Name"}
              </h1>
              {p.headline && (
                <p className="text-[11px] font-semibold text-[#475569] mt-0.5">{p.headline}</p>
              )}
            </div>
          </div>

          <div className="col-span-5 space-y-1 text-[9.5px] text-[#334155] break-all">
            {contacts.map((c, idx) => {
              const Icon = c.icon;
              return (
                <div key={idx} className="flex items-center gap-1.5">
                  <Icon className="h-3 w-3 shrink-0" style={{ color: accent }} />
                  <span>{c.val}</span>
                </div>
              );
            })}
          </div>
        </header>

        {!hiddenSections?.summary && p.summary?.trim() && (
          <p className="mb-3 pb-2.5 border-b border-[#e2e8f0] text-[10.5px] text-[#334155] leading-[1.42]">
            {p.summary}
          </p>
        )}

        <div className="grid grid-cols-12 gap-5 items-start">
          <div className={`col-span-6 ${secGap}`}>{leftCols.map((k) => renderSectionBody(k))}</div>
          <div className={`col-span-6 ${secGap}`}>{rightCols.map((k) => renderSectionBody(k))}</div>
        </div>
      </div>
    );
  }

  // 6. NOVO EXECUTIVE & NOVO IT / DEVELOPER (1-Column Clean Authority + Warm/Slate Contact Strip)
  const orderedKeys =
    templateId === "compact-mono"
      ? ["summary", "skills", ...sectionOrder.filter((k) => k !== "summary" && k !== "skills")]
      : sectionOrder;

  return (
    <div
      id="resume-print-sheet"
      className={`print-only-sheet bg-white text-[#111827] shadow-lg border border-[#e2e8f0] ${fontClass} min-h-[960px]`}
    >
      {/* Top accent hairline for Developer IT template */}
      {templateId === "compact-mono" && (
        <div className="h-2 w-full" style={{ backgroundColor: accent }} />
      )}

      <div className={padClass}>
        <header className="mb-3">
          <h1 className="text-2xl font-extrabold tracking-tight text-[#111827]">
            {p.fullName || "Your Name"}
          </h1>
          {p.headline && (
            <p className="text-[12px] font-bold mt-0.5" style={{ color: accent }}>
              {p.headline}
            </p>
          )}
          {!hiddenSections?.summary && p.summary?.trim() && (
            <p className="mt-1.5 text-[10.5px] text-[#334155] leading-[1.45]">{p.summary}</p>
          )}

          {contacts.length > 0 && (
            <div
              className="mt-2.5 rounded-lg px-3 py-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-[#1e293b]"
              style={{
                backgroundColor: templateId === "classic-serif" ? "#f7f6f4" : "#eef2f6",
              }}
            >
              {contacts.map((c, idx) => {
                const Icon = c.icon;
                return (
                  <span key={idx} className="inline-flex items-center gap-1.5">
                    <Icon className="h-3 w-3 shrink-0" style={{ color: accent }} />
                    <span>{c.val}</span>
                  </span>
                );
              })}
            </div>
          )}
        </header>

        <div className={secGap}>
          {orderedKeys
            .filter((k) => k !== "summary")
            .map((k) => renderSectionBody(k))}
        </div>
      </div>
    </div>
  );
}
