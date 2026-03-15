// toolbar.js

import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  return (
    <div className="px-2">
      <div className="flex flex-wrap gap-3 items-center">
        {/* Existing nodes */}
        <DraggableNode type="customInput" label="Input" />
        <DraggableNode type="llm" label="LLM" />
        <DraggableNode type="customOutput" label="Output" />
        <DraggableNode type="text" label="Text" />

        {/* New demo nodes (Part 1) */}
        <DraggableNode type="math" label="Math" />
        <DraggableNode type="merge" label="Merge" />
        <DraggableNode type="filter" label="Filter" />
        <DraggableNode type="delay" label="Delay" />
        <DraggableNode type="note" label="Note" />
      </div>
    </div>
  );
};