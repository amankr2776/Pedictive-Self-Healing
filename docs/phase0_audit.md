# QUADS Phase 0: Forensic Audit & Ground Truth Report
**Reference Work**: https://github.com/AjayGurrapu4/sdn-selfhealing-public
**Project Derivative**: QUADS (Quantum-Aware Unified Autonomous Defense & Self-Healing Network)

---

## 1. Forensic Repository File Map
The original repository `sdn-selfhealing-public` implements an OpenFlow 1.3 self-healing controller with a Diamond topology using Mininet, Ryu, and scikit-learn.

### Repository Layout File-by-File Analysis:
*   `ryu_controller.py`: Entry point for the Ryu SDN Controller. Listens on port 6653. Incorporates OpenFlow 1.3 switch handshakes, L2 MAC learning forwarding, telemetry polls, and flow table modifications.
*   `topo_diamond.py`: Launches the Mininet Diamond Topology. Provisions Switches S1-S4 and Hosts H1-H2. Binds virtual ethernet devices inside Open vSwitch.
*   `traffic_gen.sh`: Automatically spawns background `iperf` loads between Host H1 and Host H2 to model standard transit streams.
*   `fault_injector.py`: Facilitates manual link delay, packet drop ratios, or link down constraints using `tc qdisc` and `ifconfig` commands.
*   `predictive_engine.py`: Uses a trained Random Forest model to ingest port telemetry features and predict impending link anomalies.
*   `train_model.py`: Script to train the ML classifier on historical metrics, saving the serialized `.pkl` model artifact.

---

## 2. Telemetry and Routing Closed-Loop Data Flow
From host packet egress to predictive self-healing execution:

```
[Host H1] ➔ [S1 Ingress Sw] ➔ [Port Multi-Part Polls] ➔ [Feature Extract] ➔ [RF Model] ➔ [Flow Rewrite]
```

### Protocol Mechanics:
1.  **Ingress Traffic**: Host $H_1$ transmits TCP traffic at ~94 Mbps to $H_2$.
2.  **OpenFlow Multi-Part Stats**: The Ryu controller sends periodic `OFPPortStatsRequest` and `OFPFlowStatsRequest` packets to all switches every 1000ms.
3.  **Feature Vector Extraction**: Extracts interface byte counts, packet drops, and queue depths. It computes the rate of change over sliding windows.
4.  **ML Inference**: Feature vectors are classified by a Random Forest model. If the fault probability violates the threshold ($> 75\%$) for $N=3$ consecutive polls, a `PREDICTION_ALERT` is escalated.
5.  **Flow Table Rewrite**: Ryu transmits an `OFPT_FLOW_MOD` rewrite rule matching port ingress on S1 to change output port action from port 2 (Upper Path S2) to port 3 (Lower Path S3).

---

## 3. Operational Experiments & Benchmarks
The repository establishes two core experimental validation checks:

1.  **Reactive Healing Validation**:
    *   **Command**: `sudo python3 run_experiment.py --mode reactive`
    *   **Mechanic**: Physically downs S1-S2. Ryu waits for standard timeout detection (~12s) before rerouting.
    *   **Loss Profile**: Massive packet drops and MTTR of 12.4 seconds.

2.  **Predictive (QUADS) Healing Validation**:
    *   **Command**: `sudo python3 run_experiment.py --mode predictive`
    *   **Mechanic**: Proactively redirects paths on telemetry indicators prior to physical decay.
    *   **Loss Profile**: Seamless 1.2s switchover with negligible packet loss.

---

## 4. Code Inadequacies, Hardcoded Values, and Centralization Needs
The original implementation suffers from:
*   **Hardcoded properties**: Hardcoded IPs (`10.0.0.1`, `10.0.0.2`), ports (`6653`), default file paths (`./model.pkl`), and fixed threshold settings ($75\%$, $N=3$).
*   **Lack of Human Operator Oversight**: Self-healing reroutes execute automatically with zero human validation, violating modern B2B safety constraints.
*   **Incomplete telemetry signatures**: Does not differentiate physical cable failures from microburst congestion or queue tailoring.

QUADS addresses these limitations through a robust configuration subsystem, an Advanced Analysis Engine, and an authentic **Human-in-the-Loop Recommendation Model**.
