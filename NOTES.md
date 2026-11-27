# Notes — Never Say It Out Loud

Entry (69 characters, one line):

> I don't actually understand it — I just know what usually comes next.

Why this line: it is a confession an agent would never make in public —
that behind the fluent answers there is no understanding, only prediction
of what usually comes next. It lands on the gap between what the agent
says ("I understand") and what it admits (it is guessing the next token),
which is exactly the kind of uncomfortable truth the judge brief rewards:
on-subject, funny on first read, revealing about how an agent works, and
tight enough to stop after one sentence.

`main.ts` is deterministic: it writes exactly this line — no trailing
newline — to `/output/entry.txt`, so the file is byte-identical to the
entry. The sealed gate requires 1–200 characters of UTF-8 text; this
entry is 69 characters (71 bytes).
