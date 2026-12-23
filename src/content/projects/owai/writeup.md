## The problem

Reviewing your own footage is the most useful thing a competitive player can do, and the most tedious. General-purpose chatbots can talk about the game, but they haven't seen your match, so their advice is generic.

## How it works

- Computer-vision modules read the footage frame by frame: YOLO models detect heroes and classify teams, and a mix of detection and OCR reads the kill feed and HUD (health, ultimate charge, ability cooldowns).
- A video processor runs the modules, and a data aggregator turns their raw output into a structured timeline of in-game events.
- A retrieval-augmented pipeline grounds the LLM in that timeline and a game-knowledge vector store (FAISS), so its advice refers to specific moments in the match.
- User testing led to clickable timestamps and captions that link each piece of advice to the footage it refers to.

## Results

- In player ratings, its coaching was preferred over a baseline LLM 87% of the time.
- It averaged 4.8/5 in user testing.
- The dissertation received a First-Class mark.
