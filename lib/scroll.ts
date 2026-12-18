/** Scroll to the site footer contact block (works with fixed nav + mobile menu). */
export function scrollToContact(onDone?: () => void) {
  const run = () => {
    const target = document.getElementById("contact");
    if (!target) return false;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    onDone?.();
    return true;
  };

  if (run()) return;

  window.setTimeout(() => {
    run();
  }, 320);
}