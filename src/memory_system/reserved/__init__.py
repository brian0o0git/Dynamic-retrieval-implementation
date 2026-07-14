"""Reserved Sprint 1 surface for future Prediction, Simulation, Dreamer, and RSSM work."""

PREDICTION_SIMULATION_STATUS = "deferred"


def is_prediction_simulation_deferred() -> bool:
    return PREDICTION_SIMULATION_STATUS == "deferred"


__all__ = ["PREDICTION_SIMULATION_STATUS", "is_prediction_simulation_deferred"]
