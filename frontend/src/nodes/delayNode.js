import { BaseNode } from "./BaseNode";

export const DelayNode = ({ id }) => {
  return (
    <BaseNode id={id} title="Delay" inputs={["in"]} outputs={["out"]}>
      <div className="text-slate-200 text-xs">Adds a delay</div>
    </BaseNode>
  );
};