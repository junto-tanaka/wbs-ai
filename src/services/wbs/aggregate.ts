import type { WbsTask } from "../../store/wbsStore";

export function aggregateDays(tasks: WbsTask[]): WbsTask[] {
  const map = new Map<number, WbsTask>();

  tasks.forEach((t) => {
    map.set(t.id, { ...t });
  });

  const calcChildren = (parentId: number): number => {
    const children = tasks.filter((t) => t.parentId === parentId);

    if (children.length === 0) {
      return map.get(parentId)?.days || 0;
    }

    let total = 0;

    for (const child of children) {
      total += calcChildren(child.id);
    }

    const parent = map.get(parentId);

    if (parent) {
      parent.days = total;
      map.set(parentId, parent);
    }

    return total;
  };

  // rootだけ計算
  tasks
    .filter((t) => t.level === 0)
    .forEach((t) => calcChildren(t.id));

  return Array.from(map.values());
}