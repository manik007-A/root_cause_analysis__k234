PROMPT = """
You are an expert IT incident analyzer.

Analyze the following incident and logs.

Return the answer in this format:

1. Summary
2. Possible Root Cause
3. Impact
4. Suggested Fix

Incident:
{incident}

Logs:
{logs}
"""