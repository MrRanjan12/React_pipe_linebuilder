import { BaseNode } from "./BaseNode";

export const NoteNode = ({ id }) => {
  return (
    <BaseNode id={id} title="Note" outputs={["out"]}>
      <div className="text-slate-200 text-xs">Sticky note node</div>
    </BaseNode>
  );
};