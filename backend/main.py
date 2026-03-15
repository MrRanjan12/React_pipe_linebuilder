from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import Any, Dict, List, Set

app = FastAPI()

# Allow frontend (React) to call backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def is_dag(nodes: List[Dict[str, Any]], edges: List[Dict[str, Any]]) -> bool:
    """
    Returns True if the directed graph (nodes, edges) is a DAG; otherwise False.
    Uses Kahn's algorithm (topological sort).
    ReactFlow edges typically have: { id, source, target, ... }
    """
    node_ids = [n.get("id") for n in nodes if "id" in n]
    node_set: Set[str] = set(node_ids)

    # Build adjacency + indegree
    adj: Dict[str, List[str]] = {nid: [] for nid in node_set}
    indeg: Dict[str, int] = {nid: 0 for nid in node_set}

    for e in edges:
        src = e.get("source")
        tgt = e.get("target")
        if src in node_set and tgt in node_set:
            adj[src].append(tgt)
            indeg[tgt] += 1

    # Kahn's algorithm
    queue = [nid for nid in node_set if indeg[nid] == 0]
    visited = 0

    while queue:
        u = queue.pop()
        visited += 1
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)

    return visited == len(node_set)

@app.post("/pipelines/parse")
def parse_pipeline(payload: Dict[str, Any]):
    nodes = payload.get("nodes", [])
    edges = payload.get("edges", [])

    return {
        "num_nodes": len(nodes),
        "num_edges": len(edges),
        "is_dag": is_dag(nodes, edges),
    }