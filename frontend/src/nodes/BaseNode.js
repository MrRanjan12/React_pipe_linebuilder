import { Handle, Position } from "reactflow";

const handleBase = {
  width: 12,
  height: 12,
  borderRadius: 9999,
  border: "2px solid rgba(255,255,255,0.75)",
  zIndex: 50,
};

export const BaseNode = ({ id, title, children, inputs = [], outputs = [] }) => {
  return (
    <div className="relative w-72 bg-slate-900/70 border border-white/10 rounded-3xl shadow-xl p-4 text-slate-100">
      {/* Title */}
      <div className="font-semibold mb-3 text-lg text-blue-400">{title}</div>

      {/* LEFT (target) handles */}
      {inputs.map((input, index) => (
        <Handle
          key={input}
          type="target"
          position={Position.Left}
          id={`${id}-${input}`}
          style={{
            ...handleBase,
            left: -10,              // ✅ node ke bahar
            top: 64 + index * 28,   // ✅ spacing
            background: "#3b82f6",  // ✅ visible blue
          }}
        />
      ))}

      {/* Content */}
      <div className="space-y-2 text-sm">{children}</div>

      {/* RIGHT (source) handles */}
      {outputs.map((output, index) => (
        <Handle
          key={output}
          type="source"
          position={Position.Right}
          id={`${id}-${output}`}
          style={{
            ...handleBase,
            right: -10,             // ✅ node ke bahar
            top: 64 + index * 28,
            background: "#22c55e",  // ✅ visible green
          }}
        />
      ))}
    </div>
  );
};