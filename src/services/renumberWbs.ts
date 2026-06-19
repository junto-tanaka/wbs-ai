import type { WbsTask } from "../store/wbsStore";

/**
 * フラット配列を元にWBS番号を完全再生成
 */
export function renumberWbs(tasks: WbsTask[]): WbsTask[] {
  const result: WbsTask[] = [];

  const build = (
    parentId: number | undefined,
    prefix: string
  ) => {
    const children = tasks.filter(
      t => t.parentId === parentId
    );

    children.forEach((task, index) => {
      const wbsNo =
        parentId === undefined
          ? String(index + 1)
          : `${prefix}.${index + 1}`;

      const updated: WbsTask = {
        ...task,
        wbsNo,
        level: parentId === undefined ? 0 : task.level,
      };

      result.push(updated);

      build(task.id, wbsNo);
    });
  };

  build(undefined, "");

  return result;
}