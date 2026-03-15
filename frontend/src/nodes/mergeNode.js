import { BaseNode } from "./BaseNode";

export const MergeNode = ({ id }) => {
  return (
    <BaseNode id={id} title="Merge" inputs={["x", "y"]} outputs={["out"]}>
      <div className="text-slate-200 text-xs">Merges two streams</div>
    </BaseNode>
  );
};