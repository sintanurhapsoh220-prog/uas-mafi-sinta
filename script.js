function showPage(pageId) {
  const sections = document.querySelectorAll("main section");
  const buttons = document.querySelectorAll("nav button");

  sections.forEach((section) => section.classList.remove("active"));
  buttons.forEach((btn) => btn.classList.remove("active"));

  document.getElementById(pageId).classList.add("active");

  const btn = Array.from(buttons).find((b) =>
    b.textContent.toLowerCase().includes(pageId)
  );
  if (btn) btn.classList.add("active");
}
