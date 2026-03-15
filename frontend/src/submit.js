// submit.js
import React from "react";
import { useReactFlow } from "reactflow";

export const SubmitButton = () => {
  const { getNodes, getEdges } = useReactFlow();

  const handleSubmit = async () => {
    try {
      const nodes = getNodes();
      const edges = getEdges();

      const res = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Backend error ${res.status}: ${text}`);
      }

      const data = await res.json();

      alert(
        `Pipeline Summary ✅\n\n` +
          `Nodes: ${data.num_nodes}\n` +
          `Edges: ${data.num_edges}\n` +
          `DAG: ${data.is_dag ? "Yes (Valid)" : "No (Cycle detected)"}`,
      );
    } catch (err) {
      alert(`Submit failed ❌\n\n${err.message}`);
      console.error(err);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
      <button
        type="button"
        onClick={handleSubmit}
        className="
    px-4 py-2 rounded-xl font-semibold
    bg-blue-600 hover:bg-blue-500 active:bg-blue-700
    transition-all duration-200
    shadow-lg shadow-blue-600/20
    hover:-translate-y-[1px] active:translate-y-0
    focus:outline-none focus:ring-2 focus:ring-blue-400/60
  ">
        Submit
      </button>
    </div>
  );
};
