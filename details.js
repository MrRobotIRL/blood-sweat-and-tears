/* The only file you need to edit. Type between the quotes, save, and all three pages update. */
const PUBLISHER = "VR Unlimited Studios";      /* the name you publish under on the Meta store */
const SUPPORT_EMAIL = "lewisscullion82@gmail.com";  /* a public email address for players, not your personal one */
const STORE_LINK = "";     /* leave empty until the game has a store page */

{
  for (const e of document.querySelectorAll(".publisher")) e.textContent = PUBLISHER || "(publisher name to be added)";
  for (const e of document.querySelectorAll(".email")) {
    if (!SUPPORT_EMAIL) { e.textContent = "(support email to be added)"; continue; }
    const a = document.createElement("a"); a.href = "mailto:" + SUPPORT_EMAIL; a.textContent = SUPPORT_EMAIL; e.replaceChildren(a);
  }
  const s = document.getElementById("store");
  if (s && STORE_LINK) { const a = document.createElement("a"); a.className = "button"; a.href = STORE_LINK; a.textContent = "Get it on Meta Quest"; s.replaceChildren(a); }
}
