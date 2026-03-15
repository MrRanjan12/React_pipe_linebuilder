import { BaseNode } from "./BaseNode";

export const MathNode = ({ id }) => {
  return (
    <BaseNode id={id} title="Math" inputs={["a", "b"]} outputs={["result"]}>
      <div className="text-slate-200 text-xs">Adds A + B</div>
    </BaseNode>
  );
};