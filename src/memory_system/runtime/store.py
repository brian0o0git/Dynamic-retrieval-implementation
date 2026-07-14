from dataclasses import dataclass, field

from memory_system.episodes.models import EpisodeInstance
from memory_system.impressions.models import Impression
from memory_system.learning.models import AuditRecord, LearningCandidate, MutationRecord
from memory_system.logs.models import LogInstance
from memory_system.observations.models import RegimeObservation
from memory_system.patterns.models import Pattern
from memory_system.retrieval.models import RetrievalResult, RetrievalTrace


@dataclass
class InMemoryRuntimeStore:
    observations: list[RegimeObservation] = field(default_factory=list)
    logs: list[LogInstance] = field(default_factory=list)
    episodes: list[EpisodeInstance] = field(default_factory=list)
    patterns: list[Pattern] = field(default_factory=list)
    impressions: list[Impression] = field(default_factory=list)
    retrieval_results: list[RetrievalResult] = field(default_factory=list)
    retrieval_traces: list[RetrievalTrace] = field(default_factory=list)
    learning_candidates: list[LearningCandidate] = field(default_factory=list)
    mutation_records: list[MutationRecord] = field(default_factory=list)
    audit_records: list[AuditRecord] = field(default_factory=list)

    def add_retrieval_bundle(self, result: RetrievalResult, trace: RetrievalTrace) -> None:
        self.retrieval_results.append(result)
        self.retrieval_traces.append(trace)

    def append_learning_candidate(self, candidate: LearningCandidate) -> None:
        self.learning_candidates.append(candidate)

    def append_mutation_record(self, mutation_record: MutationRecord) -> None:
        self.mutation_records.append(mutation_record)

    def append_audit_record(self, audit_record: AuditRecord) -> None:
        if audit_record.immutability.get("append_only") is not True:
            raise ValueError("AuditRecord must be append-only")
        self.audit_records.append(audit_record)

    def replace_pattern(self, pattern: Pattern) -> None:
        self.patterns = [
            pattern if existing.pattern_id == pattern.pattern_id else existing
            for existing in self.patterns
        ]

    def replace_impression(self, impression: Impression) -> None:
        self.impressions = [
            impression if existing.impression_id == impression.impression_id else existing
            for existing in self.impressions
        ]
