import { useCallback, useState } from "react";
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";

import TechTreeNode from "./components/TechTreeNode";
import TopicInput from "./components/TopicInput";
import sampleTree from "./data/sampleTree";
import "./App.css";

const nodeTypes = { techTree: TechTreeNode };

function buildFlowData(tree, onNodeStatusClick) {
  const nodes = tree.nodes.map((n) => ({
    id: n.id,
    type: "techTree",
    position: n.position,
    data: {
      label: n.label,
      category: n.category,
      definition: n.data.definition,
      importance: n.data.importance,
      status: n.status,
      onStatusClick: () => onNodeStatusClick(n.id),
    },
  }));

  const edges = tree.edges.map((e) => ({
    id: e.id,
    source: e.source,
    target: e.target,
    animated: e.animated,
    style: { stroke: "#00f0ff", strokeWidth: 2 },
    markerEnd: { type: "arrowclosed", color: "#00f0ff" },
  }));

  return { nodes, edges };
}

function getNextStatus(current) {
  if (current === "available") return "completed";
  if (current === "completed") return "available";
  return current; // locked stays locked
}

function updateUnlocks(treeData) {
  const completedIds = new Set(
    treeData.nodes.filter((n) => n.status === "completed").map((n) => n.id)
  );

  return {
    ...treeData,
    nodes: treeData.nodes.map((node) => {
      if (node.status === "completed") return node;

      const prerequisites = treeData.edges
        .filter((e) => e.target === node.id)
        .map((e) => e.source);

      const allMet =
        prerequisites.length === 0 || prerequisites.every((id) => completedIds.has(id));

      return { ...node, status: allMet ? "available" : "locked" };
    }),
    edges: treeData.edges.map((edge) => {
      const sourceNode = treeData.nodes.find((n) => n.id === edge.source);
      const targetNode = treeData.nodes.find((n) => n.id === edge.target);
      const sourceCompleted = sourceNode?.status === "completed";
      const targetAvailable =
        targetNode?.status === "available" || targetNode?.status === "completed";

      return { ...edge, animated: sourceCompleted && targetAvailable };
    }),
  };
}

export default function App() {
  const [topic, setTopic] = useState("");
  const [treeData, setTreeData] = useState(null);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const handleStatusClick = useCallback(
    (nodeId) => {
      setTreeData((prev) => {
        if (!prev) return prev;

        const updated = {
          ...prev,
          nodes: prev.nodes.map((n) =>
            n.id === nodeId ? { ...n, status: getNextStatus(n.status) } : n
          ),
        };

        const withUnlocks = updateUnlocks(updated);
        const flow = buildFlowData(withUnlocks, handleStatusClick);
        setNodes(flow.nodes);
        setEdges(flow.edges);

        return withUnlocks;
      });
    },
    [setNodes, setEdges]
  );

  const handleTopicSubmit = useCallback(
    (inputTopic) => {
      setTopic(inputTopic);
      const initialTree = updateUnlocks(sampleTree);
      setTreeData(initialTree);

      const flow = buildFlowData(initialTree, handleStatusClick);
      setNodes(flow.nodes);
      setEdges(flow.edges);
    },
    [handleStatusClick, setNodes, setEdges]
  );

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">SISTINA</h1>
        <p className="app-subtitle">Tech Tree Learning Navigator</p>
      </header>

      {!treeData ? (
        <div className="landing">
          <div className="landing-glow" />
          <h2 className="landing-title">학습 여정을 시작하세요</h2>
          <p className="landing-desc">
            주제를 입력하면 AI가 최적의 학습 경로를 테크트리로 생성합니다
          </p>
          <TopicInput onSubmit={handleTopicSubmit} />
        </div>
      ) : (
        <div className="flow-wrapper">
          <div className="flow-topic-bar">
            <span className="flow-topic-label">{topic}</span>
          </div>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ padding: 0.3 }}
            minZoom={0.3}
            maxZoom={2}
          >
            <Background color="#1e293b" gap={20} size={1} />
            <Controls className="flow-controls" />
            <MiniMap
              nodeColor={(n) => {
                const s = n.data?.status;
                if (s === "completed") return "#22c55e";
                if (s === "available") return "#00f0ff";
                return "#374151";
              }}
              maskColor="rgba(0, 0, 0, 0.7)"
              style={{ backgroundColor: "#0f172a" }}
            />
          </ReactFlow>
        </div>
      )}
    </div>
  );
}
