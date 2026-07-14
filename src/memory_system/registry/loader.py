from pathlib import Path

from memory_system.config import get_repo_root
from memory_system.registry.models import RegistryFileStatus, RegistryManifest


REGISTRY_FILES = {
    "codebook_registry": {
        "name": "CB-INDEX",
        "relative_path": Path("docs/codebooks/CB-INDEX-Codebook-Registry-Manifest-v2_2-0714-MEMORY.md"),
        "required_version": "v2.2",
        "required_id": "CB-INDEX",
    },
    "constitution_registry": {
        "name": "CONST-INDEX",
        "relative_path": Path("docs/constitution/CONST-INDEX-Constitution-Registry-Manifest-v2_1-0714-MEMORY.md"),
        "required_version": "v2.1",
        "required_id": "CONST-INDEX",
    },
    "schema_registry": {
        "name": "SCHEMA-INDEX",
        "relative_path": Path("docs/schemas/SCHEMA-INDEX-Schema-Registry-Manifest-v1_0-0714-MEMORY.md"),
        "required_version": "v1.0",
        "required_id": "SCHEMA-INDEX",
    },
    "rfc_registry": {
        "name": "RFC-INDEX",
        "relative_path": Path("docs/rfc/RFC-INDEX-Implementation-RFC-Registry-Manifest-v1_0-0714-MEMORY.md"),
        "required_version": "v1.0",
        "required_id": "RFC-INDEX",
    },
}

SPRINT_1_RFC_FILES = [
    {
        "name": "RFC-1000",
        "relative_path": Path("docs/rfc/RFC-1000-System-Architecture-Blueprint-v1_0-0714-MEMORY.md"),
        "required_version": "v1.0",
        "required_id": "RFC-1000",
    },
    {
        "name": "RFC-1001",
        "relative_path": Path("docs/rfc/RFC-1001-Repository-Architecture-Registry-Loading-v1_0-0714-MEMORY.md"),
        "required_version": "v1.0",
        "required_id": "RFC-1001",
    },
    {
        "name": "RFC-1010",
        "relative_path": Path("docs/rfc/RFC-1010-Validation-Engine-Test-Strategy-v1_0-0714-MEMORY.md"),
        "required_version": "v1.0",
        "required_id": "RFC-1010",
    },
    {
        "name": "RFC-INDEX",
        "relative_path": Path("docs/rfc/RFC-INDEX-Implementation-RFC-Registry-Manifest-v1_0-0714-MEMORY.md"),
        "required_version": "v1.0",
        "required_id": "RFC-INDEX",
    },
]


def _load_text(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def _check_file(repo_root: Path, spec: dict[str, object]) -> RegistryFileStatus:
    relative_path = spec["relative_path"]
    if not isinstance(relative_path, Path):
        raise TypeError("relative_path must be a pathlib.Path")

    path = repo_root / relative_path
    exists = path.exists()
    required_version = str(spec["required_version"])
    required_id = str(spec["required_id"])
    notes: list[str] = []

    if not exists:
        notes.append("missing file")
        return RegistryFileStatus(
            name=str(spec["name"]),
            path=path,
            exists=False,
            required_version=required_version,
            required_id=required_id,
            notes=notes,
        )

    text = _load_text(path)
    version_found = required_version in text
    id_found = required_id in text

    if not version_found:
        notes.append(f"required version {required_version} not found")
    if not id_found:
        notes.append(f"required id {required_id} not found")

    return RegistryFileStatus(
        name=str(spec["name"]),
        path=path,
        exists=True,
        required_version=required_version,
        version_found=version_found,
        required_id=required_id,
        id_found=id_found,
        notes=notes,
    )


def _collect_missing(statuses: list[RegistryFileStatus]) -> list[str]:
    return [str(status.path) for status in statuses if not status.exists]


def _collect_version_mismatches(statuses: list[RegistryFileStatus]) -> list[str]:
    mismatches: list[str] = []
    for status in statuses:
        if not status.exists:
            continue
        if not status.version_found or not status.id_found:
            mismatches.append(status.name)
    return mismatches


def load_registry_manifest(repo_root: Path | None = None) -> RegistryManifest:
    root = repo_root if repo_root is not None else get_repo_root()

    codebook_registry = _check_file(root, REGISTRY_FILES["codebook_registry"])
    constitution_registry = _check_file(root, REGISTRY_FILES["constitution_registry"])
    schema_registry = _check_file(root, REGISTRY_FILES["schema_registry"])
    rfc_registry = _check_file(root, REGISTRY_FILES["rfc_registry"])
    sprint_1_rfcs = [_check_file(root, spec) for spec in SPRINT_1_RFC_FILES]

    registry_statuses = [
        codebook_registry,
        constitution_registry,
        schema_registry,
        rfc_registry,
    ]
    all_statuses = registry_statuses + sprint_1_rfcs
    missing_files = _collect_missing(all_statuses)
    version_mismatches = _collect_version_mismatches(all_statuses)

    if any(not status.exists for status in registry_statuses):
        status = "invalid"
    elif missing_files or version_mismatches:
        status = "partial"
    else:
        status = "valid"

    return RegistryManifest(
        repository_root=root,
        codebook_registry=codebook_registry,
        constitution_registry=constitution_registry,
        schema_registry=schema_registry,
        rfc_registry=rfc_registry,
        sprint_1_rfcs=sprint_1_rfcs,
        missing_files=missing_files,
        version_mismatches=version_mismatches,
        status=status,
    )
