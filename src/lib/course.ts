/**
 * The owner's NCU course CE6146 *Introduction to Deep Learning*, for the exam-prep page
 * (src/pages/ce6146.astro). Questions written from its slides, in-class exercises and past final
 * exams (source `ncu-intro-dl`) carry the tag `ce6146` plus one tag per lecture, exercise or exam. Syllabus weeks
 * whose slides are not in the bank yet point at the bank topics that cover them: move a week to
 * COURSE_LECTURES when questions from its slides are added.
 */
import { msg } from "./i18n";

export const COURSE_TAG = "ce6146";

/**
 * How many times as often timed and mixed tests draw a course question as any other question
 * (`QuizSettings.courseWeight`): as often, more, mostly.
 */
export const COURSE_WEIGHTS = [1, 4, 16] as const;
export type CourseWeight = (typeof COURSE_WEIGHTS)[number];
export const DEFAULT_COURSE_WEIGHT: CourseWeight = 4;

export const isCourseWeight = (value: unknown): value is CourseWeight =>
  COURSE_WEIGHTS.includes(value as CourseWeight);

/** Draw weights for a test: `weight` for the ids in `courseIds`, 1 for the rest. */
export const courseWeight =
  (courseIds: ReadonlySet<string>, weight: number) =>
  (id: string): number =>
    courseIds.has(id) ? weight : 1;

export interface CourseUnit {
  /** Translation key of the label. */
  label: string;
  tag: string;
}

export const COURSE_LECTURES: readonly CourseUnit[] = [
  { label: msg("Lecture 1 · Deep learning basics"), tag: "ce6146-l01" },
  { label: msg("Lecture 2 · Feedforward neural networks"), tag: "ce6146-l02" },
  { label: msg("Lecture 3 · Optimization and regularization"), tag: "ce6146-l03" },
  { label: msg("Lecture 4 · Convolutional neural networks"), tag: "ce6146-l04" },
  { label: msg("Lecture 5 · Git and GitHub"), tag: "ce6146-l05" },
  { label: msg("Lecture 6 · Recurrent neural networks"), tag: "ce6146-l06" },
  { label: msg("Lecture 7 · Attention and transformers"), tag: "ce6146-l07" },
  { label: msg("Lecture 8 · Graph neural networks"), tag: "ce6146-l08" },
  { label: msg("Lecture 9 · Explainable AI and reinforcement learning"), tag: "ce6146-l09" },
];

export const COURSE_EXERCISES: readonly CourseUnit[] = [
  { label: msg("Exercise 1"), tag: "ce6146-ex01" },
  { label: msg("Exercise 2"), tag: "ce6146-ex02" },
  { label: msg("Exercise 3"), tag: "ce6146-ex03" },
  { label: msg("Exercise 4"), tag: "ce6146-ex04" },
  { label: msg("Exercise 5"), tag: "ce6146-ex05" },
  { label: msg("Exercise 6"), tag: "ce6146-ex06" },
  { label: msg("Exercise 7"), tag: "ce6146-ex07" },
  { label: msg("Exercise 8"), tag: "ce6146-ex08" },
  { label: msg("Exercise 9"), tag: "ce6146-ex09" },
  { label: msg("Exercise 10"), tag: "ce6146-ex10" },
];

/** Past final exams, newest first: every item paraphrased (or an equivalent bank question tagged). */
export const COURSE_EXAMS: readonly CourseUnit[] = [
  { label: msg("Final exam 115-1 (fall 2026)"), tag: "ce6146-final-1151" },
  { label: msg("Final exam 114-1 (fall 2025)"), tag: "ce6146-final-1141" },
  { label: msg("Final exam 113-1 (fall 2024)"), tag: "ce6146-final-1131" },
  { label: msg("Final exam 112-1 (fall 2023)"), tag: "ce6146-final-1121" },
];

/** A past final exam is taken whole, like the real one: every question in two hours. */
export const FINAL_EXAM_MINUTES = 120;

/** Time limit of a whole-exam test on `tag` (a past final exam); undefined for any other tag. */
export function wholeExamMs(tag: string): number | undefined {
  return COURSE_EXAMS.some((e) => e.tag === tag) ? FINAL_EXAM_MINUTES * 60_000 : undefined;
}

export interface CourseWeek {
  /** Translation key of the label. */
  label: string;
  /** Bank topics that cover the week. */
  topics: readonly string[];
}

/** Later weeks of the syllabus, in teaching order. */
export const COURSE_UPCOMING: readonly CourseWeek[] = [
  { label: msg("Autoencoders and GANs"), topics: ["autoencoders", "gans"] },
];
