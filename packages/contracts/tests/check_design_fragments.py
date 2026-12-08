"""Check v0.4 design fragments with synthetic positive/negative cases.

Development-only dependency: Python 3 and jsonschema with Draft 2020-12 support.
This does not execute the application or prove scientific/authorization semantics.
"""
import json
from pathlib import Path

from jsonschema import Draft202012Validator, FormatChecker

root = Path(__file__).resolve().parents[1]
validators = {}
for path in sorted((root / "schemas").glob("*.v0.4.schema.json")):
    schema = json.loads(path.read_text())
    Draft202012Validator.check_schema(schema)
    validators[path.name.removesuffix(".v0.4.schema.json")] = (
        Draft202012Validator(schema, format_checker=FormatChecker())
    )
cases = json.loads((root / "examples" / "design-cases.v0.4.json").read_text())
assert cases["synthetic"] is True
failures = []
for case in cases["cases"]:
    actual = validators[case["schema"]].is_valid(case["instance"])
    if actual != case["valid"]:
        failures.append(case["name"])
if failures:
    raise SystemExit("Unexpected contract outcomes: " + ", ".join(failures))
print(f"Validated {len(validators)} schemas and {len(cases['cases'])} synthetic cases.")
