from memory_system.patterns.models import Pattern


ALLOWED_PATTERN_STATES = {
    "candidate",
    "approved",
    "rejected",
    "anomalous",
    "deprecated",
    "superseded",
    "needs_revalidation",
}


def validate_pattern(pattern: Pattern) -> list[str]:
    errors: list[str] = []

    if pattern.schema_id != "SCHEMA-04":
        errors.append("schema_id must be SCHEMA-04")
    if pattern.pattern_state not in ALLOWED_PATTERN_STATES:
        errors.append("pattern_state is not allowed")
    if pattern.pattern_state == "finalized":
        errors.append("Pattern must not use finalized state")

    refs = pattern.source_episodes.get("source_episode_refs", [])
    if not refs:
        errors.append("Pattern requires source_episode_refs")
    if pattern.source_episodes.get("source_episode_count") != len(refs):
        errors.append("source_episode_count must equal source_episode_refs length")

    if not pattern.validation.get("all_source_episodes_finalized"):
        errors.append("approved Pattern requires finalized source Episodes")

    if pattern.pattern_state == "approved":
        if pattern.support_metrics.get("support_count", 0) < 1:
            errors.append("approved Pattern requires support_count >= 1")
        if not pattern.validation.get("source_logsequence_preserved"):
            errors.append("Pattern must preserve source LogSequence trace")

    signature = pattern.pattern_signature
    if signature == pattern.source_episodes:
        errors.append("Pattern signature must not replace source_episode_refs")
    if signature.get("external_transition_summary") == signature.get("basin_route_evidence_summary"):
        errors.append("external_transition_summary must be separated from basin_route_evidence_summary")
    if not pattern.validation.get("transition_evidence_boundary_preserved"):
        errors.append("transition evidence boundary must be preserved")
    if not pattern.validation.get("no_direct_impression_write"):
        errors.append("Pattern must not directly write Impression")

    return errors
