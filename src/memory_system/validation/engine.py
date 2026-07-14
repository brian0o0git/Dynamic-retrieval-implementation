from dataclasses import dataclass
from pathlib import Path

from memory_system.codebooks.canonical import BAGUA_BITS, resolve_pair_code
from memory_system.config import (
    DEFAULT_REPO_ROOT,
    get_codebooks_dir,
    get_constitution_dir,
    get_repo_root,
    get_rfc_dir,
    get_schemas_dir,
)
from memory_system.registry.loader import load_registry_manifest
from memory_system.validation.invariants import (
    get_allowed_runtime_field_names,
    is_prediction_simulation_deferred,
    validate_global_invariants,
)


@dataclass(frozen=True)
class ValidationEngine:
    repo_root: Path | None = None

    @property
    def canonical_invariant_checks(self) -> tuple[str, ...]:
        return (
            "external_transition_is_not_basin_route_evidence",
            "cb04_route_is_not_log_pair_external_transition",
            "episodecode_is_not_logsequence",
            "retrieval_is_read_only",
            "prediction_simulation_is_deferred",
            "mutation_requires_approved_learning_candidate",
            "audit_record_is_append_only",
        )

    def validate_project_paths(self) -> list[str]:
        errors: list[str] = []
        root = self.repo_root or get_repo_root()
        if str(root) != DEFAULT_REPO_ROOT:
            errors.append(f"repository root must be {DEFAULT_REPO_ROOT}")
        if "D:\\Users\\a5201\\Desktop\\0714-MEMORY" in DEFAULT_REPO_ROOT:
            errors.append("default repository root must not use the old D drive path")
        for path in (
            get_codebooks_dir(),
            get_constitution_dir(),
            get_schemas_dir(),
            get_rfc_dir(),
            root / "src",
            root / "tests",
        ):
            if not path.exists():
                errors.append(f"missing required path: {path}")
        return errors

    def validate_registry_files(self) -> list[str]:
        manifest = load_registry_manifest(self.repo_root)
        if manifest.status == "valid":
            return []
        return manifest.missing_files + manifest.version_mismatches

    def validate_codebook_mapping(self) -> list[str]:
        errors: list[str] = []
        if BAGUA_BITS["坎"] != "010":
            errors.append("坎 must map to 010")
        if BAGUA_BITS["巽"] != "110":
            errors.append("巽 must map to 110")
        if BAGUA_BITS["乾"] != "111":
            errors.append("乾 must map to 111")
        if resolve_pair_code("坎", "巽", "LOG") != "LOG-21":
            errors.append("坎巽 must resolve to LOG-21")
        if resolve_pair_code("巽", "乾", "LOG") != "LOG-33":
            errors.append("巽乾 must resolve to LOG-33")
        if resolve_pair_code("坎", "乾", "EP") != "EP-17":
            errors.append("坎乾 must resolve to EP-17")
        return errors

    def validate_global_invariants(self) -> list[str]:
        return validate_global_invariants()

    def validate_no_forbidden_active_dependencies(self) -> list[str]:
        if not is_prediction_simulation_deferred():
            return ["Prediction / Simulation must remain deferred in Sprint 1"]
        return []

    def validate_canonical_example(self) -> list[str]:
        if resolve_pair_code("巽", "乾", "LOG") == "LOG-37":
            return ["巽乾 must not resolve to LOG-37"]
        return []

    def uses_forbidden_runtime_field(self, field_name: str) -> bool:
        return field_name not in get_allowed_runtime_field_names()

    def validate_all(self) -> list[str]:
        errors: list[str] = []
        errors.extend(self.validate_project_paths())
        errors.extend(self.validate_registry_files())
        errors.extend(self.validate_codebook_mapping())
        errors.extend(self.validate_global_invariants())
        errors.extend(self.validate_no_forbidden_active_dependencies())
        errors.extend(self.validate_canonical_example())
        return errors
