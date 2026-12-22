import { PROJECT_IDEAS_PART_1 } from "./projectIdeasPart1.js";
import { PROJECT_IDEAS_PART_2 } from "./projectIdeasPart2.js";
import { PROJECT_IDEAS_PART_3 } from "./projectIdeasPart3.js";

export const FREE_PROJECT_IDEAS_LIMIT = 20;

export const PROJECT_IDEAS = [
  ...PROJECT_IDEAS_PART_1,
  ...PROJECT_IDEAS_PART_2,
  ...PROJECT_IDEAS_PART_3,
];

export const PROJECT_DOMAINS = [
  "All Domains",
  ...Array.from(new Set(PROJECT_IDEAS.map((p) => p.domain))).sort(),
];

export const PROJECT_DIFFICULTIES = ["All", "Easy", "Medium", "Hard"];

export function isAiProject(project) {
  return project?.isAi !== false;
}

export function isProjectLocked(project, leadProfile) {
  if (!project || leadProfile) return false;
  return Number(project.id) > FREE_PROJECT_IDEAS_LIMIT;
}

export function buildStarterPrompt(project) {
  if (!project) return "";
  const isAi = isAiProject(project);
  return [
    `Build "${project.title}" as a production-grade ${project.domain} web application.`,
    ``,
    `1. Core Goal & Problem:`,
    `- ${project.tagline}`,
    `- Problem to solve: ${project.problemSolved}`,
    ``,
    isAi
      ? `2. Required AI Touch & Architecture:`
      : `2. Core System Architecture & Determinism (No AI Required):`,
    `- ${isAi ? "AI Pattern" : "Core Pattern"}: ${project.aiPattern}`,
    `- ${isAi ? "Recommended Models" : "Runtime / Architecture"}: ${project.aiModels}`,
    `- Design rule: ${project.aiTouch}`,
    `- Data flow: ${project.architectureFlow.join(" -> ")}`,
    ``,
    `3. Tech Stack:`,
    `- Frontend: ${project.stack.frontend}`,
    `- Backend: ${project.stack.backend}`,
    `- ${isAi ? "AI & Data" : "Data & State"}: ${project.stack.aiData}`,
    `- Infra: ${project.stack.infra}`,
    ``,
    `4. MVP Deliverables to Scaffold First:`,
    ...project.mvpFeatures.map((feat, idx) => `${idx + 1}. ${feat}`),
    ``,
    `5. Engineering Milestones:`,
    ...project.milestones.map((m, idx) => `- Milestone ${idx + 1}: ${m}`),
    ``,
    isAi
      ? `Start by designing the folder tree, database/JSON schemas, strict Zod validation, and clean mobile-first UI (375px + desktop, zero horizontal overflow). Never hallucinate unverified facts; put deterministic guardrails before AI generation.`
      : `Start by designing the folder tree, clean data schemas, strict validation/concurrency tests, and responsive mobile-first UI (375px + desktop, zero horizontal overflow). Keep all core logic deterministic, reliable, and well-tested.`,
  ].join("\n");
}
