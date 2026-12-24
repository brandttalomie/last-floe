// The phone's Back button (and the swipe from the edge). Without this it drops the whole page, even in the middle of a game.
// f() deals with one press: it closes whatever is on top and gives back true, or false when there is nothing left to close.
export function onBack(f) {
  let armed = false,
    letGo = false;
  const arm = () => {
    if (armed || letGo) return;
    try {
      history.pushState({ pen: 1 }, '');
      armed = true;
    } catch {}
  };
  // browsers only count a step that follows a tap
  addEventListener('click', arm, { capture: true });
  addEventListener('popstate', () => {
    if (!armed) return;
    armed = false;
    if (f()) return arm();
    letGo = true;
    history.back();
    setTimeout(() => (letGo = false), 600);
  });
}
