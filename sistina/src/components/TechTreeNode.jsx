import { Handle, Position } from "reactflow";

const categoryColors = {
  computing_thinking: "#a78bfa",
  architecture: "#60a5fa",
  schema: "#34d399",
  module: "#fbbf24",
  exception: "#f87171",
};

const statusConfig = {
  locked: {
    icon: "\u{1F512}",
    borderColor: "#374151",
    opacity: 0.5,
  },
  available: {
    icon: "\u{1F4A1}",
    borderColor: "#00f0ff",
    opacity: 1,
  },
  completed: {
    icon: "\u2705",
    borderColor: "#22c55e",
    opacity: 1,
  },
};

export default function TechTreeNode({ data }) {
  const { label, category, definition, importance, status, onStatusClick } = data;
  const catColor = categoryColors[category] || "#94a3b8";
  const config = statusConfig[status] || statusConfig.locked;

  return (
    <div
      className="tech-tree-node"
      style={{
        borderColor: config.borderColor,
        opacity: config.opacity,
        boxShadow:
          status === "available"
            ? `0 0 15px ${config.borderColor}40, 0 0 30px ${config.borderColor}20`
            : status === "completed"
              ? `0 0 10px ${config.borderColor}30`
              : "none",
      }}
      onClick={() => onStatusClick?.()}
    >
      <Handle type="target" position={Position.Top} className="tech-tree-handle" />

      <div className="node-header">
        <span className="node-icon">{config.icon}</span>
        <span className="node-label">{label}</span>
      </div>

      <div className="node-category" style={{ color: catColor }}>
        {category.replace("_", " ")}
      </div>

      <div className="node-definition">{definition}</div>

      {importance === "high" && <div className="node-importance">CORE</div>}

      <Handle type="source" position={Position.Bottom} className="tech-tree-handle" />
    </div>
  );
}
