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

export type GenerateResponse = {
  tasks: WbsTask[];
};