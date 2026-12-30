# Working on Pen Island

Several chats work on this repo at once. These rules keep them from undoing each other's work.

- **New graphics, animation, weapons and effects start in `testburg/`,** behind a switch. Read `testburg/README.md` for the steps from testing to the game. Nothing moves into `v1/` or the live game until Brandt has approved it.
- **One branch per piece of work.** Never push straight to `main` or `gh-pages`, never force-push, and fetch before you start. Merging to `main` and publishing are Brandt's decisions.
- **Before saying something is done,** run its checks and look at the result on screen. Say what was not tested. Frame rates count only from a real phone.
- **Whoever built a version does not review it.** Use a different chat, and turn each fault it measures into a check.
- **Never loosen a test, a limit or a kept picture to get a pass.** If one really has to change, do it separately and say why.
- **`v1/` is the version being prepared. The folder above it is the live game.** Leave the live game alone unless asked.
- Built files (`app.js`, `brawl.js`, `testburg/site/`) are made by their build command, never edited by hand.
- This repo is public: no passwords, keys or private details in any file.
