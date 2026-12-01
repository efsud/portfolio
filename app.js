// Native HTML keeps the portfolio readable with or without JavaScript.
// Open a research note when a visitor follows a link directly to its contents.
function revealLinkedNote() {
  if (!location.hash) return;
  const target = document.getElementById(location.hash.slice(1));
  const note = target?.closest('details');
  if (note) note.open = true;
}
revealLinkedNote();
window.addEventListener('hashchange', revealLinkedNote);
