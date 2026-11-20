import type { CourseChapter } from "./course-types.ts";
import type { CoursePlan, LearningState } from "./types.ts";
import { chapterRecord, resumePage, resumeStep, stepCompleted } from "./course-progress.ts";
import { studyPages } from "./course-delivery.ts";

export function courseSchedule(state: LearningState, chapters: CourseChapter[], plan: CoursePlan) {
  const units = chapters.flatMap(chapter => {
    const totalPages = chapter.steps.reduce((sum, step) => sum + studyPages(step).length, 0);
    const minutes = Math.max(2, Math.ceil(chapter.minutes / totalPages));
    return chapter.steps.flatMap(step => stepCompleted(state, chapter, step) ? [] : studyPages(step).flatMap((page, index) => {
      const cursor = chapterRecord(state, chapter.id).cursor;
      if (cursor?.stepId === step.id && index < resumePage(state, chapter, step)) return [];
      return [{ chapterId: chapter.id, chapterTitle: chapter.title, stepId: step.id, page: index, title: page.title, minutes }];
    }));
  });
  const savedChapter = chapters.find(chapter => chapter.id === (state.course?.stagePositions?.[chapters[0]?.stage] ?? state.course?.active?.chapterId));
  const activeStep = savedChapter && resumeStep(state, savedChapter);
  const activeIndex = units.findIndex(unit => unit.chapterId === savedChapter?.id && unit.stepId === activeStep?.id);
  const ordered = activeIndex > 0 ? [...units.slice(activeIndex), ...units.slice(0, activeIndex)] : units;
  const sessions: (typeof units)[] = [];
  const budget = Math.max(3, plan.minutes - Math.max(2, Math.round(plan.minutes * .2)));
  for (const unit of ordered) {
    const last = sessions.at(-1);
    if (!last || last.reduce((sum, item) => sum + item.minutes, 0) + unit.minutes > budget) sessions.push([unit]);
    else last.push(unit);
  }
  return { sessions, weeks: Math.ceil(sessions.length / plan.daysPerWeek) };
}
