import type { WbsTask } from "../store/wbsStore";
import { useState, useMemo } from "react";

type Props = {
  tasks: WbsTask[];
};

const LEFT = 220;
const CELL = 28;

function toDate(str: string) {
  const d = new Date(str);
  d.setHours(0, 0, 0, 0);
  return d;
}

function isHoliday(d: Date) {
  return d.getDay() === 0 || d.getDay() === 6;
}

function format(d: Date) {
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export default function GanttChart({ tasks }: Props) {
  const [showHoliday, setShowHoliday] = useState(true);

  const valid = tasks.filter((t) => t.startDate && t.days > 0);

  const { grid, minDate } = useMemo(() => {
    if (!valid.length) return { grid: [], minDate: new Date() };

    const min = new Date(
      Math.min(...valid.map((t) => toDate(t.startDate).getTime()))
    );

    const max = new Date(
      Math.max(
        ...valid.map((t) => {
          const d = toDate(t.startDate);
          d.setDate(d.getDate() + t.days - 1);
          return d.getTime();
        })
      )
    );

    const total =
      Math.floor((max.getTime() - min.getTime()) / 86400000) + 1;

    const grid = Array.from({ length: total }).map((_, i) => {
      const d = new Date(min);
      d.setDate(d.getDate() + i);
      d.setHours(0, 0, 0, 0);
      return d;
    });

    return { grid, minDate: min };
  }, [valid]);

  if (!grid.length) return <div>データなし</div>;

  return (
    <div style={{ marginTop: 20 }}>
      <div style={{ display: "flex", gap: 12 }}>
        <h3 style={{ margin: 0 }}>ガントチャート</h3>
        <button onClick={() => setShowHoliday((p) => !p)}>
          休日 {showHoliday ? "ON" : "OFF"}
        </button>
      </div>

      <div style={{ overflowX: "auto", marginTop: 10 }}>
        <div style={{ display: "flex", minWidth: LEFT + grid.length * CELL }}>

          {/* 左 */}
          <div style={{ width: LEFT }}>
            <div style={{ height: 28 }} />
            {valid.map((t) => (
              <div
                key={t.id}
                style={{
                  height: 28,
                  fontSize: 12,
                  padding: "4px 8px",
                  borderBottom: "1px solid #eee",
                }}
              >
                {t.wbsNo} {t.name}
              </div>
            ))}
          </div>

          {/* 右 */}
          <div>

            {/* 日付ヘッダー */}
            <div style={{ display: "flex" }}>
              {grid.map((d, i) => (
                <div
                  key={i}
                  style={{
                    width: CELL,
                    height: 28,
                    fontSize: 10,
                    textAlign: "center",
                    borderRight: "1px solid #eee",
                    background:
                      showHoliday && isHoliday(d)
                        ? "#fee2e2"
                        : "#fff",
                  }}
                >
                  {i % 2 === 0 ? format(d) : ""}
                </div>
              ))}
            </div>

            {/* 行 */}
            {valid.map((task) => {
              const start = Math.floor(
                (toDate(task.startDate).getTime() -
                  minDate.getTime()) /
                  86400000
              );

              const end = start + task.days - 1;

              return (
                <div
                  key={task.id}
                  style={{ display: "flex", height: 28 }}
                >
                  {grid.map((d, i) => {
                    const inRange = i >= start && i <= end;

                    return (
                      <div
                        key={i}
                        style={{
                          width: CELL,
                          height: 28,
                          borderRight: "1px solid #eee",
                          background:
                            showHoliday && isHoliday(d)
                              ? "#fee2e2"
                              : inRange
                              ? "#3b82f6"
                              : "#f9fafb",
                        }}
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}