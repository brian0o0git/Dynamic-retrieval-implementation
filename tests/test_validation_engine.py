from memory_system.validation import (
    ValidationEngine,
    get_allowed_runtime_field_names,
    is_prediction_simulation_deferred,
    validate_global_invariants,
)


def test_validate_global_invariants_returns_no_errors():
    assert validate_global_invariants() == []


def test_validation_engine_exposes_canonical_invariant_checks():
    engine = ValidationEngine()
    checks = engine.canonical_invariant_checks
    assert "external_transition_is_not_basin_route_evidence" in checks
    assert "prediction_simulation_is_deferred" in checks


def test_forbidden_runtime_field_name_is_not_allowed():
    forbidden_name = "transition" + "_path"
    assert forbidden_name not in get_allowed_runtime_field_names()
    assert ValidationEngine().uses_forbidden_runtime_field(forbidden_name)


def test_prediction_simulation_deferred_check_passes():
    assert is_prediction_simulation_deferred()
    assert ValidationEngine().validate_no_forbidden_active_dependencies() == []
