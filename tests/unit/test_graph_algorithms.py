import pytest
from axiom_engine.graphs import DirectedGraph, Edge, EdgeType, GraphCycleError, Node, NodeType

COMMIT = "b500a2ee95134f81d74da7911d7378dd2853d042"


def node(identifier: str) -> Node:
    return Node(identifier, NodeType.FUNCTION, identifier, COMMIT)


def graph() -> DirectedGraph:
    nodes = [node(name) for name in "abcde"]
    edges = [
        Edge("a", "b", EdgeType.CALLS),
        Edge("a", "c", EdgeType.CALLS),
        Edge("b", "d", EdgeType.CALLS),
        Edge("c", "d", EdgeType.CALLS),
        Edge("d", "e", EdgeType.CALLS),
    ]
    return DirectedGraph(nodes, edges)


def test_breadth_and_depth_first_are_deterministic() -> None:
    subject = graph()
    assert subject.breadth_first("a") == ["a", "b", "c", "d", "e"]
    assert subject.depth_first("a") == ["a", "b", "d", "e", "c"]


def test_reverse_impact_and_neighbourhood() -> None:
    subject = graph()
    assert subject.breadth_first("e", reverse=True) == ["e", "d", "b", "c", "a"]
    assert subject.neighbourhood("d", radius=1) == {"b", "c", "d", "e"}


def test_tarjan_finds_cycle_and_topological_sort_rejects_it() -> None:
    subject = graph()
    subject.add_edge(Edge("e", "b", EdgeType.CALLS))
    assert any(set(component) == {"b", "d", "e"} for component in subject.strongly_connected_components())
    with pytest.raises(GraphCycleError):
        subject.topological_order()


def test_topological_order_respects_dependencies() -> None:
    order = graph().topological_order()
    assert order.index("a") < order.index("b") < order.index("d") < order.index("e")
    assert order.index("a") < order.index("c") < order.index("d")

