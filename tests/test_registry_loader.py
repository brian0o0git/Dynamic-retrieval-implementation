from pathlib import Path

from memory_system.registry import RegistryManifest, load_registry_manifest


def test_load_registry_manifest_returns_manifest():
    manifest = load_registry_manifest()
    assert isinstance(manifest, RegistryManifest)
    assert manifest.status in {"valid", "partial", "invalid"}


def test_required_registry_files_are_checked():
    manifest = load_registry_manifest()
    assert manifest.codebook_registry.name == "CB-INDEX"
    assert manifest.constitution_registry.name == "CONST-INDEX"
    assert manifest.schema_registry.name == "SCHEMA-INDEX"
    assert manifest.rfc_registry.name == "RFC-INDEX"


def test_sprint_1_rfcs_are_checked_only_for_sprint_1_scope():
    manifest = load_registry_manifest()
    checked = {status.name for status in manifest.sprint_1_rfcs}
    assert checked == {"RFC-1000", "RFC-1001", "RFC-1010", "RFC-INDEX"}


def test_real_registry_manifest_is_valid_for_current_docs():
    manifest = load_registry_manifest()
    assert manifest.missing_files == []
    assert manifest.version_mismatches == []
    assert manifest.status == "valid"


def test_missing_files_are_recorded(tmp_path: Path):
    manifest = load_registry_manifest(tmp_path)
    assert manifest.missing_files
    assert manifest.status == "invalid"
