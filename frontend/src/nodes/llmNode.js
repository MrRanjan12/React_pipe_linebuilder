// llmNode.js

import { BaseNode } from "./BaseNode";

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      inputs={["system", "prompt"]}
      outputs={["response"]}
    >
      <div className="text-slate-200 text-xs">
        Large Language Model node.
      </div>

      <div className="text-slate-400 text-[11px]">
        Inputs: system + prompt → Output: response
      </div>
    </BaseNode>
  );
};