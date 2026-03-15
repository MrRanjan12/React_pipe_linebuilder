import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );

  const [outputType, setOutputType] = useState(data?.outputType || "Text");

  return (
    <BaseNode
      id={id}
      title="Output"
      inputs={["value"]}
      outputs={["debug"]}   // ✅ add this to create right handle
    >
      <label className="flex flex-col">
        <span>Name:</span>
        <input
          className="bg-slate-800 rounded px-2 py-1 text-xs"
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
        />
      </label>

      <label className="flex flex-col">
        <span>Type:</span>
        <select
          className="bg-slate-800 rounded px-2 py-1 text-xs"
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </label>

      <div className="text-[11px] text-slate-400">
        (Debug) Right handle added for cycle testing
      </div>
    </BaseNode>
  );
};