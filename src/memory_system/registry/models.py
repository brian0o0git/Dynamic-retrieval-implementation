from dataclasses import dataclass, field
from pathlib import Path
from typing import Literal


@dataclass(frozen=True)
class RegistryFileStatus:
    name: str
    path: Path
    exists: bool
    required_version: str | None = None
    version_found: bool = False
    required_id: str | None = None
    id_found: bool = False
    notes: list[str] = field(default_factory=list)


@dataclass(frozen=True)
class RegistryManifest:
    repository_root: Path
    codebook_registry: RegistryFileStatus
    constitution_registry: RegistryFileStatus
    schema_registry: RegistryFileStatus
    rfc_registry: RegistryFileStatus
    sprint_1_rfcs: list[RegistryFileStatus]
    missing_files: list[str]
    version_mismatches: list[str]
    status: Literal["valid", "invalid", "partial"]
