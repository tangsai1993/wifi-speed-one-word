# Design notes — Wi-Fi Speed, One Word

The contest asks for one word, so the word has to carry the joke and
the note just proves it. "Archaeology" turns a slow connection into
excavation: every page is a fossil you dig up layer by layer. It
beats plain "slow" or "dial-up" because it names a whole discipline
of waiting, and the fossil image lands instantly.

Alternatives considered: "Molasses" (sweet but overused), "Geology"
(close, but rocks do not load), "Patience" (a virtue, not a speed).
Archaeology keeps the dig, the dust and the deep time in one word.

Implementation: pure Node `main.ts`, no dependencies. It creates
`MAKEFUN_OUTPUT_DIR` if needed, writes the line to `entry.txt`
there, and prints the same line.
