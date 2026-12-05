from dataclasses import dataclass
from enum import StrEnum


class NodeType(StrEnum):
    FILE = "FILE"
    MODULE = "MODULE"
    CLASS = "CLASS"
    FUNCTION = "FUNCTION"
    METHOD = "METHOD"
    INTERFACE = "INTERFACE"
    TYPE_ALIAS = "TYPE_ALIAS"
    PUBLIC_API = "PUBLIC_API"
    TEST_CASE = "TEST_CASE"


class EdgeType(StrEnum):
    IMPORTS = "IMPORTS"
    EXPORTS = "EXPORTS"
    CALLS = "CALLS"
    REFERENCES = "REFERENCES"
    INHERITS = "INHERITS"
    IMPLEMENTS = "IMPLEMENTS"
    CONTAINS = "CONTAINS"
    COVERED_BY = "COVERED_BY"
    DEPENDS_ON = "DEPENDS_ON"


class Resolution(StrEnum):
    RESOLVED = "RESOLVED"
    PARTIAL = "PARTIAL"
    UNRESOLVED = "UNRESOLVED"


@dataclass(frozen=True, slots=True)
class Node:
    id: str
    kind: NodeType
    name: str
    repository_commit: str


@dataclass(frozen=True, slots=True)
class Edge:
    source: str
    target: str
    kind: EdgeType
    resolution: Resolution = Resolution.RESOLVED
    confidence: float = 1.0

    def __post_init__(self) -> None:
        if not 0.0 <= self.confidence <= 1.0:
            raise ValueError("edge confidence must be between 0 and 1")

