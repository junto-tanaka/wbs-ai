import { create } from "zustand";
import { renumberWbs } from "../services/renumberWbs";

export type WbsTask = {
  id: number;
  wbsNo: string;
  level: number;
  parentId?: number;

  name: string;
  assignee: string;

  startDate: string;
  endDate: string;
  days: number;

  status: "未着手" | "進行中" | "完了";
};

type WbsStore = {
  tasks: WbsTask[];
  nextId: number;

  // =====================
  // calendar
  // =====================
  holidays: string[];
  showHolidays: boolean;

  addHoliday: (date: string) => void;
  removeHoliday: (date: string) => void;
  toggleHolidayView: () => void;

  // =====================
  // WBS
  // =====================
  setTasks: (tasks: WbsTask[]) => void;

  addTask: () => void;
  addChildTask: (parentId: number) => void;

  updateTask: (
    id: number,
    field: keyof WbsTask,
    value: string | number
  ) => void;

  deleteTask: (id: number) => void;

  recalcWbs: () => void;
};

export const useWbsStore = create<WbsStore>((set) => ({
  tasks: [],
  nextId: 1,

  // =====================
  // calendar state
  // =====================
  holidays: [],
  showHolidays: true,

  addHoliday: (date) =>
    set((state) => ({
      holidays: [...new Set([...state.holidays, date])],
    })),

  removeHoliday: (date) =>
    set((state) => ({
      holidays: state.holidays.filter((d) => d !== date),
    })),

  toggleHolidayView: () =>
    set((state) => ({
      showHolidays: !state.showHolidays,
    })),

  // =====================
  // WBS
  // =====================

  setTasks: (tasks) =>
    set(() => ({
      tasks: renumberWbs(tasks),
      nextId:
        tasks.length > 0
          ? Math.max(...tasks.map((t) => t.id)) + 1
          : 1,
    })),

  addTask: () =>
    set((state) => {
      const id = state.nextId;

      const newTask: WbsTask = {
        id,
        wbsNo: "",
        level: 0,
        parentId: undefined,

        name: "",
        assignee: "",

        startDate: "",
        endDate: "",
        days: 1,

        status: "未着手",
      };

      const tasks = [...state.tasks, newTask];

      return {
        tasks: renumberWbs(tasks),
        nextId: id + 1,
      };
    }),

  addChildTask: (parentId) =>
    set((state) => {
      const parentIndex = state.tasks.findIndex(
        (t) => t.id === parentId
      );

      if (parentIndex === -1) return state;

      const parent = state.tasks[parentIndex];
      const id = state.nextId;

      const newTask: WbsTask = {
        id,
        wbsNo: "",
        level: parent.level + 1,
        parentId,

        name: "",
        assignee: "",

        startDate: "",
        endDate: "",
        days: 1,

        status: "未着手",
      };

      const inserted = [
        ...state.tasks.slice(0, parentIndex + 1),
        newTask,
        ...state.tasks.slice(parentIndex + 1),
      ];

      return {
        tasks: renumberWbs(inserted),
        nextId: id + 1,
      };
    }),

  updateTask: (id, field, value) =>
    set((state) => {
      const calcEndDate = (start: string, days: number) => {
        if (!start) return "";
        const d = new Date(start);
        d.setDate(d.getDate() + days - 1);
        return d.toISOString().split("T")[0];
      };

      const updated = state.tasks.map((task) => {
        if (task.id !== id) return task;

        let newTask = {
          ...task,
          [field]: value,
        } as WbsTask;

        if (field === "startDate" || field === "days") {
          const start =
            field === "startDate"
              ? (value as string)
              : task.startDate;

          const days =
            field === "days"
              ? Number(value)
              : task.days;

          newTask.startDate = start;
          newTask.days = days;
          newTask.endDate = calcEndDate(start, days);
        }

        return newTask;
      });

      return {
        tasks: renumberWbs(updated),
      };
    }),

  deleteTask: (id) =>
    set((state) => ({
      tasks: renumberWbs(
        state.tasks.filter((t) => t.id !== id)
      ),
    })),

  recalcWbs: () =>
    set((state) => ({
      tasks: renumberWbs(state.tasks),
    })),
}));