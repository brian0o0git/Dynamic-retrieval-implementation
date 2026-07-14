from memory_system.impressions.models import Impression


ALLOWED_IMPRESSION_STATES = {
    "candidate",
    "approved",
    "consolidated",
    "rejected",
    "anomalous",
    "deprecated",
    "superseded",
    "needs_revalidation",
}


def validate_impression(impression: Impression) -> list[str]:
    errors: list[str] = []

    if impression.schema_id != "SCHEMA-05":
        errors.append("schema_id must be SCHEMA-05")
    if impression.impression_state not in ALLOWED_IMPRESSION_STATES:
        errors.append("impression_state is not allowed")
    if impression.impression_state == "finalized":
        errors.append("Impression must not use finalized state")

    refs = impression.source_patterns.get("source_pattern_refs", [])
    if not refs:
        errors.append("Impression requires source_pattern_refs")
    if impression.source_patterns.get("source_pattern_count") != len(refs):
        errors.append("source_pattern_count must equal source_pattern_refs length")

    if not impression.validation.get("all_source_patterns_approved_or_audited"):
        errors.append("consolidated Impression requires approved or audited Patterns")

    if impression.impression_state == "consolidated":
        if not impression.validation.get("source_pattern_trace_preserved"):
            errors.append("Impression must preserve source Pattern trace")
        if not impression.validation.get("source_episode_trace_reachable"):
            errors.append("source Episode trace must be reachable through source Pattern")
        if impression.consolidation_metrics.get("support_pattern_count", 0) < 1:
            errors.append("consolidated Impression requires support_pattern_count >= 1")

    signature = impression.impression_signature
    if signature == impression.source_patterns:
        errors.append("Impression signature must not replace source_pattern_refs")
    if signature.get("external_transition_abstraction") == signature.get("basin_route_evidence_abstraction"):
        errors.append("external_transition_abstraction must be separated from basin_route_evidence_abstraction")
    if not impression.validation.get("transition_evidence_boundary_preserved"):
        errors.append("transition evidence boundary must be preserved")
    if not impression.validation.get("no_direct_retrieval_write"):
        errors.append("Retrieval must not directly write Impression")
    if not impression.validation.get("no_direct_prediction_write"):
        errors.append("Prediction must not directly write Impression")

    return errors
