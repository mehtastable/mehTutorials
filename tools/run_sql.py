"""Run a .sql file in an empty in-memory SQLite database and print each result as a table. Used by run_examples.py.
Whole decimals print without .0, the same as in the editor on the page."""
import sqlite3
import sys

db = sqlite3.connect(":memory:", isolation_level=None)
db.execute("PRAGMA foreign_keys = ON")
statement = ""
for line in open(sys.argv[1], encoding="utf-8"):
    statement += line
    if not sqlite3.complete_statement(statement):
        continue
    try:
        cur = db.execute(statement)
    except sqlite3.Error as err:
        print(f"Error: {err}\n")
        statement = ""
        continue
    if cur.description:
        head = [c[0] for c in cur.description]
        rows = [["NULL" if v is None else str(int(v)) if isinstance(v, float) and v.is_integer() else str(v) for v in r] for r in cur]
        width = [max(len(x) for x in col) for col in zip(head, *rows)]
        for r in [head, ["-" * w for w in width], *rows]:
            print("  ".join(v.ljust(w) for v, w in zip(r, width)).rstrip())
        print()
    statement = ""
