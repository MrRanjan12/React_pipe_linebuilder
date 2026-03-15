// draggableNode.js

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      onDragStart={(event) => onDragStart(event, type)}
      draggable
      className="
        cursor-grab active:cursor-grabbing
        min-w-[90px] h-[44px]
        flex items-center justify-center
        px-4
        rounded-xl
        bg-slate-800
        hover:bg-slate-700
        border border-white/10
        text-sm font-medium text-white
        transition-all duration-200
        shadow-md hover:shadow-lg
      "
    >
      {label}
    </div>
  );
};