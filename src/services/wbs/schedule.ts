import type { WbsTask } from "../../store/wbsStore";

export function calcEndDate(start: string, days: number): string {
  if (!start) return "";

  const date = new Date(start);

  date.setDate(date.getDate() + (days - 1));

  return date.toISOString().split("T")[0];
}

export function applySchedule(tasks: WbsTask[]): WbsTask[] {
  return tasks.map((task) => {
    if (!task.startDate || !task.days) return task;

    return {
      ...task,
      endDate: calcEndDate(task.startDate, task.days),
    };
  });
}