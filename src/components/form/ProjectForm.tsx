import { useForm } from "react-hook-form";
import type { ProjectFormData } from "../../types/project";
import { generateWbs } from "../../services/api";
import { useNavigate } from "react-router-dom";
import { useWbsStore } from "../../store/wbsStore";

export default function ProjectForm() {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ProjectFormData>({
    defaultValues: {
      duration: "6ヶ月",
      members: "5人",
      language: "Java",
    },
  });

  const navigate = useNavigate();
  const setTasks = useWbsStore((state) => state.setTasks);

  const onSubmit = async (data: ProjectFormData) => {
    try {
      const result = await generateWbs(data);

      setTasks(result.tasks);

      navigate("/editor");
    } catch (error) {
      console.error(error);
      alert("WBSの生成に失敗しました");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{
        background: "#fff",
        padding: 32,
        borderRadius: 12,
        boxShadow: "0 2px 8px rgba(0,0,0,.1)",
      }}
    >
      <h1>WBS Generator</h1>

      <div style={{ marginTop: 20 }}>
        <label>プロジェクト名</label>

        <input
          {...register("projectName", { required: true })}
          style={{ width: "100%" }}
        />
      </div>

      <div style={{ marginTop: 20 }}>
        <label>概要</label>

        <textarea
          {...register("description")}
          rows={5}
          style={{ width: "100%" }}
        />
      </div>

      <div style={{ marginTop: 20 }}>
        <label>期間</label>

        <select {...register("duration")}>
          <option>1ヶ月</option>
          <option>3ヶ月</option>
          <option>6ヶ月</option>
          <option>12ヶ月</option>
        </select>
      </div>

      <div style={{ marginTop: 20 }}>
        <label>人数</label>

        <select {...register("members")}>
          <option>1人</option>
          <option>3人</option>
          <option>5人</option>
          <option>10人</option>
          <option>20人</option>
        </select>
      </div>

      <div style={{ marginTop: 20 }}>
        <label>開発言語</label>

        <select {...register("language")}>
          <option>Java</option>
          <option>C#</option>
          <option>Python</option>
          <option>TypeScript</option>
          <option>Go</option>
          <option>OutSystems</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        style={{
          marginTop: 24,
          width: "100%",
          padding: 14,
          fontSize: 16,
        }}
      >
        {isSubmitting ? "生成中..." : "生成"}
      </button>
    </form>
  );
}