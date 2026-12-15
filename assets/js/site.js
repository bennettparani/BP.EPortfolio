// Copy-to-clipboard for the email button. Shown only when JavaScript runs.
document.querySelectorAll("[data-copy]").forEach((button) => {
  const label = button.textContent;
  const status = document.getElementById("copy-status");
  let timer;

  button.hidden = false;

  button.addEventListener("click", async () => {
    const text = button.dataset.copy;

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Older browsers, or pages not served over HTTPS.
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.append(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }

    button.textContent = "Email copied";
    status.textContent = "Email address copied";
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.textContent = label;
      status.textContent = "";
    }, 2000);
  });
});
