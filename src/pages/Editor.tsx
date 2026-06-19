import Layout from "../components/layout/Layout";
import { useWbsStore } from "../store/wbsStore";

import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import SortableRow from "../components/SortableRow";
import GanttChart from "../components/GanttChart";

export default function Editor() {
  const {
    tasks,
    addTask,
    addChildTask,
    updateTask,
    deleteTask,
    setTasks,
  } = useWbsStore();

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = tasks.findIndex((t) => t.id === active.id);
    const newIndex = tasks.findIndex((t) => t.id === over.id);

    const newTasks = arrayMove(tasks, oldIndex, newIndex);

    setTasks(newTasks);
  };

  return (
    <Layout>
      {/* ヘッダー */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <h1 style={{ margin: 0 }}>WBS Editor</h1>

        <button
          onClick={addTask}
          style={{
            padding: "6px 12px",
            background: "#2563eb",
            color: "#fff",
            borderRadius: 6,
            border: "none",
            cursor: "pointer",
          }}
        >
          ＋ タスク追加
        </button>
      </div>

      {/* ===================== */}
      {/* WBS TABLE */}
      {/* ===================== */}
      <div
        style={{
          marginTop: 20,
          background: "#fff",
          borderRadius: 12,
          boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
          overflow: "hidden",
        }}
      >
        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              tableLayout: "fixed",
            }}
          >
            <thead style={{ background: "#f8fafc" }}>
              <tr>
                <th style={{ ...thStyle, width: 40 }}>Drag</th>
                <th style={{ ...thStyle, width: 60 }}>WBS</th>
                <th style={{ ...thStyle, width: 320 }}>タスク</th>
                <th style={{ ...thStyle, width: 140 }}>担当</th>
                <th style={{ ...thStyle, width: 140 }}>開始日</th>
                <th style={{ ...thStyle, width: 140 }}>終了日</th>
                <th style={{ ...thStyle, width: 90 }}>工数</th>
                <th style={{ ...thStyle, width: 80 }}>操作</th>
              </tr>
            </thead>

            <SortableContext
              items={tasks.map((t) => t.id)}
              strategy={verticalListSortingStrategy}
            >
              <tbody>
                {tasks.map((task) => (
                  <SortableRow key={task.id} task={task}>
                    <td style={tdStyle}>{task.wbsNo}</td>

                    {/* タスク列 */}
                    <td
                      style={{
                        ...tdStyle,
                        paddingLeft: task.level * 20,
                      }}
                    >
                      <input
                        value={task.name}
                        onChange={(e) =>
                          updateTask(task.id, "name", e.target.value)
                        }
                        style={inputStyle}
                      />
                    </td>

                    <td style={tdStyle}>
                      <input
                        value={task.assignee}
                        onChange={(e) =>
                          updateTask(task.id, "assignee", e.target.value)
                        }
                        style={inputStyle}
                      />
                    </td>

                    <td style={tdStyle}>
                      <input
                        type="date"
                        value={task.startDate}
                        onChange={(e) =>
                          updateTask(task.id, "startDate", e.target.value)
                        }
                        style={inputStyle}
                      />
                    </td>

                    <td style={tdStyle}>
                      <input
                        type="date"
                        value={task.endDate}
                        readOnly
                        style={{ ...inputStyle, background: "#f3f4f6" }}
                      />
                    </td>

                    <td style={tdStyle}>
                      <input
                        type="number"
                        value={task.days}
                        onChange={(e) =>
                          updateTask(task.id, "days", Number(e.target.value))
                        }
                        style={{ ...inputStyle, width: 70 }}
                      />
                    </td>

                    {/* 操作列 */}
                    <td style={tdStyle}>
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            addChildTask(task.id);
                          }}
                          style={childBtnStyle}
                        >
                          ＋子
                        </button>

                        <button
                          onClick={() => deleteTask(task.id)}
                          style={deleteBtnStyle}
                        >
                          削除
                        </button>
                      </div>
                    </td>
                  </SortableRow>
                ))}
              </tbody>
            </SortableContext>
          </table>
        </DndContext>
      </div>

      {/* ===================== */}
      {/* GANTT CHART */}
      {/* ===================== */}
      <div
        style={{
          marginTop: 30,
          background: "#fff",
          borderRadius: 12,
          padding: 16,
          boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
        }}
      >
        <GanttChart tasks={tasks} />
      </div>
    </Layout>
  );
}

/* ===================== */

const thStyle: React.CSSProperties = {
  padding: 8,
  textAlign: "center",
  fontSize: 13,
  background: "#f8fafc",
  borderBottom: "1px solid #e5e7eb",
};

const tdStyle: React.CSSProperties = {
  padding: 8,
  borderBottom: "1px solid #f1f5f9",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "4px 6px",
  border: "1px solid #e5e7eb",
  borderRadius: 4,
  boxSizing: "border-box",
};

const childBtnStyle: React.CSSProperties = {
  fontSize: 11,
  padding: "3px 6px",
  background: "#10b981",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  cursor: "pointer",
};

const deleteBtnStyle: React.CSSProperties = {
  fontSize: 11,
  padding: "3px 6px",
  background: "#ef4444",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  cursor: "pointer",
};