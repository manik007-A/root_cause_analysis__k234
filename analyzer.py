import ollama
from prompts import PROMPT


def fallback_analysis(incident: str, logs: str) -> str:
    logs_lower = logs.lower()

    if "timeout" in logs_lower and "database" in logs_lower:
        root_cause = "Database timeout or slow query issue"
        impact = "Requests may fail or become slow"
        fix = "Check DB connectivity, query performance, and connection pool configuration"
    elif "connection refused" in logs_lower:
        root_cause = "Dependent service is unavailable"
        impact = "Application cannot connect to required service"
        fix = "Verify whether the target service is running and reachable"
    elif "disk full" in logs_lower:
        root_cause = "Disk/storage capacity issue"
        impact = "Writes, logs, or uploads may fail"
        fix = "Clean disk space and monitor storage usage"
    elif "cpu" in logs_lower or "high load" in logs_lower:
        root_cause = "High CPU usage"
        impact = "Performance degradation"
        fix = "Inspect heavy processes, optimize workload, or scale resources"
    else:
        root_cause = "Possible application or dependency issue"
        impact = "System behavior may be unstable"
        fix = "Check full logs, dependent services, and recent deployments"

    return f"""
1. Summary
Incident reported: {incident}

2. Possible Root Cause
{root_cause}

3. Impact
{impact}

4. Suggested Fix
{fix}
""".strip()


def analyze_incident(incident: str, logs: str) -> str:
    prompt = PROMPT.format(
        incident=incident,
        logs=logs
    )

    try:
        response = ollama.chat(
            model="gemma:2b",
            messages=[
                {
                    "role": "system",
                    "content": "You are an expert IT incident analyzer."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        return "LLM RESPONSE\n\n" + response["message"]["content"]

    except Exception as e:
        return fallback_analysis(incident, logs) + f"\n\n[Ollama Error: {str(e)}]"