from memory_system.config import (
    DEFAULT_REPO_ROOT,
    get_codebooks_dir,
    get_constitution_dir,
    get_rfc_dir,
    get_schemas_dir,
)


def test_default_repo_root_is_c_drive_path():
    assert DEFAULT_REPO_ROOT == r"C:\Users\a5201\Desktop\0714-MEMORY"
    assert r"D:\Users\a5201\Desktop\0714-MEMORY" not in DEFAULT_REPO_ROOT


def test_docs_subdirectories_are_resolved_under_docs():
    assert get_codebooks_dir().parts[-2:] == ("docs", "codebooks")
    assert get_constitution_dir().parts[-2:] == ("docs", "constitution")
    assert get_schemas_dir().parts[-2:] == ("docs", "schemas")
    assert get_rfc_dir().parts[-2:] == ("docs", "rfc")
