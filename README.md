# LurkD

A real-life hide and seek game you play with friends in the street, from the browser. No install, no account.

**Play: https://mxdall.github.io/lurkd/**

One player creates a game and gets a six-character code. Everyone else joins with it. One player is picked at random as the hunter, everyone else hides.

## How a round works

1. **Hide phase.** The hiders run off. The hunter sits on a locked screen with a countdown.
2. **Hunt phase.** The hunter's position streams live to every hider. The hunter sees only himself.
3. **Reveals.** Every couple of minutes the hunter sees every hider as a live dot for a few seconds, with their GPS accuracy on the label. Ten seconds before each reveal the hiders get a warning. When the reveal ends the dots disappear completely: no trail, no last-known marker, and the stored positions are wiped from memory.
4. **Catch.** The hunter picks a name, the hider confirms on their own phone, and the two phones must agree they are close, with the distance shown.
5. **End.** The hunter wins by catching everyone. The hiders win if the clock runs out.

The host can set the hide time, how often a reveal happens, how long it lasts, the hunt time limit, the catch distance, and a play zone that warns anyone who leaves it. Anyone can press **Get me out** at any moment.

## Browser limits, honestly

- **The page has to stay open and the screen has to stay on.** A browser cannot track you while the screen is locked or the tab is in the background. The game holds a screen wake lock during play, but if your phone locks, you disappear from the map.
- **Vibration is Android only.** On iPhone the warning before a reveal is on screen only, plus a short beep.
- **GPS is 5 to 25 m outdoors.** Every dot prints its accuracy so a bad fix never looks exact.
- The map is standard OpenStreetMap. No key, no billing.

## How it works

Three free public MQTT relays carry nothing but ciphertext. The six-character room code is run through PBKDF2 in the browser to derive both the AES-GCM key and the topic name, so the code is the invite and the key, and nothing about a room is readable or findable without it. Phase timings come from the host's schedule plus a ping/pong clock offset over the relay, so both phones agree on when a reveal starts without trusting either clock.

`index.html` is the landing page. `game.html` is the game: one self-contained file with its libraries inlined, no build step.
