import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

export default function SortableRow({ task, children }: any) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: task.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <tr ref={setNodeRef} style={style}>
      {/* ドラッグハンドルだけに適用 */}
      <td
        {...attributes}
        {...listeners}
        style={{
          cursor: "grab",
          width: 40,
          textAlign: "center",
          userSelect: "none",
        }}
      >
        ☰
      </td>

      {children}
    </tr>
  );
}