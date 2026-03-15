import { useState, useEffect } from "react";
import { BaseNode } from "./BaseNode";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const [variables, setVariables] = useState([]);

  // Extract {{variable}} names
  useEffect(() => {
    const matches = [...currText.matchAll(/{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g)];
    const extracted = [...new Set(matches.map((m) => m[1]))];
    setVariables(extracted);
  }, [currText]);

  return (
    <BaseNode
      id={id}
      title="Text"
      inputs={variables}
      outputs={["output"]}
    >
      <textarea
        className="bg-slate-800 rounded px-2 py-1 text-xs resize-none overflow-hidden"
        value={currText}
        onChange={(e) => setCurrText(e.target.value)}
        rows={Math.max(2, currText.split("\n").length)}
      />
    </BaseNode>
  );
};