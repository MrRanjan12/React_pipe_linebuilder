import { BaseNode } from "./BaseNode";

export const FilterNode = ({ id }) => {
  return (
    <BaseNode id={id} title="Filter" inputs={["in"]} outputs={["out"]}>
      <div className="text-slate-200 text-xs">Filters input</div>
    </BaseNode>
  );
};