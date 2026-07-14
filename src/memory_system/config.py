from pathlib import Path
import os


DEFAULT_REPO_ROOT = r"C:\Users\a5201\Desktop\0714-MEMORY"
ENV_REPO_ROOT = "MEMORY_REPO_ROOT"
DOCS_DIR = "docs"
CODEBOOKS_DIR = "codebooks"
CONSTITUTION_DIR = "constitution"
SCHEMAS_DIR = "schemas"
RFC_DIR = "rfc"
PROMPTS_DIR = "prompts"


def get_repo_root() -> Path:
    configured_root = os.environ.get(ENV_REPO_ROOT)
    if configured_root:
        return Path(configured_root)
    return Path(DEFAULT_REPO_ROOT)


def get_docs_dir() -> Path:
    return get_repo_root() / DOCS_DIR


def get_codebooks_dir() -> Path:
    return get_docs_dir() / CODEBOOKS_DIR


def get_constitution_dir() -> Path:
    return get_docs_dir() / CONSTITUTION_DIR


def get_schemas_dir() -> Path:
    return get_docs_dir() / SCHEMAS_DIR


def get_rfc_dir() -> Path:
    return get_docs_dir() / RFC_DIR


def get_prompts_dir() -> Path:
    return get_repo_root() / PROMPTS_DIR
