from collections import deque
from collections.abc import Iterable

from .models import Edge, Node


class GraphCycleError(ValueError):
    pass


class DirectedGraph:
    """Small deterministic graph core; traversal order follows node insertion order."""

    def __init__(self, nodes: Iterable[Node] = (), edges: Iterable[Edge] = ()) -> None:
        self.nodes: dict[str, Node] = {}
        self._forward: dict[str, list[str]] = {}
        self._reverse: dict[str, list[str]] = {}
        for node in nodes:
            self.add_node(node)
        for edge in edges:
            self.add_edge(edge)

    def add_node(self, node: Node) -> None:
        if node.id in self.nodes and self.nodes[node.id] != node:
            raise ValueError(f"conflicting node id: {node.id}")
        self.nodes[node.id] = node
        self._forward.setdefault(node.id, [])
        self._reverse.setdefault(node.id, [])

    def add_edge(self, edge: Edge) -> None:
        missing = {edge.source, edge.target} - self.nodes.keys()
        if missing:
            raise KeyError(f"edge references unknown nodes: {sorted(missing)}")
        if edge.target not in self._forward[edge.source]:
            self._forward[edge.source].append(edge.target)
            self._reverse[edge.target].append(edge.source)

    def breadth_first(self, start: str, *, reverse: bool = False) -> list[str]:
        self._require(start)
        adjacency = self._reverse if reverse else self._forward
        visited = {start}
        queue = deque([start])
        result: list[str] = []
        while queue:
            current = queue.popleft()
            result.append(current)
            for neighbour in adjacency[current]:
                if neighbour not in visited:
                    visited.add(neighbour)
                    queue.append(neighbour)
        return result

    def depth_first(self, start: str, *, reverse: bool = False) -> list[str]:
        self._require(start)
        adjacency = self._reverse if reverse else self._forward
        result: list[str] = []
        visited: set[str] = set()

        def visit(current: str) -> None:
            visited.add(current)
            result.append(current)
            for neighbour in adjacency[current]:
                if neighbour not in visited:
                    visit(neighbour)

        visit(start)
        return result

    def strongly_connected_components(self) -> list[list[str]]:
        index = 0
        indices: dict[str, int] = {}
        lowlinks: dict[str, int] = {}
        stack: list[str] = []
        on_stack: set[str] = set()
        components: list[list[str]] = []

        def connect(node: str) -> None:
            nonlocal index
            indices[node] = lowlinks[node] = index
            index += 1
            stack.append(node)
            on_stack.add(node)
            for neighbour in self._forward[node]:
                if neighbour not in indices:
                    connect(neighbour)
                    lowlinks[node] = min(lowlinks[node], lowlinks[neighbour])
                elif neighbour in on_stack:
                    lowlinks[node] = min(lowlinks[node], indices[neighbour])
            if lowlinks[node] == indices[node]:
                component: list[str] = []
                while True:
                    member = stack.pop()
                    on_stack.remove(member)
                    component.append(member)
                    if member == node:
                        break
                components.append(component)

        for node in self.nodes:
            if node not in indices:
                connect(node)
        return components

    def topological_order(self) -> list[str]:
        indegree = {node: len(self._reverse[node]) for node in self.nodes}
        queue = deque(node for node in self.nodes if indegree[node] == 0)
        result: list[str] = []
        while queue:
            current = queue.popleft()
            result.append(current)
            for neighbour in self._forward[current]:
                indegree[neighbour] -= 1
                if indegree[neighbour] == 0:
                    queue.append(neighbour)
        if len(result) != len(self.nodes):
            raise GraphCycleError("topological order is undefined for a cyclic graph")
        return result

    def neighbourhood(self, start: str, radius: int = 1) -> set[str]:
        self._require(start)
        if radius < 0:
            raise ValueError("radius must be non-negative")
        found = {start}
        frontier = {start}
        for _ in range(radius):
            frontier = {
                neighbour
                for node in frontier
                for neighbour in (*self._forward[node], *self._reverse[node])
                if neighbour not in found
            }
            found.update(frontier)
        return found

    def _require(self, node: str) -> None:
        if node not in self.nodes:
            raise KeyError(f"unknown node: {node}")

