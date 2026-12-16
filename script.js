/* Fridas Möbel & Byggnadsvård – liten hjälp-JavaScript
   1. Mobilmenyn (öppna/stäng)
   2. Kontaktformuläret (Formspree) – skickar bara när ett riktigt ID finns */

(function () {
  "use strict";

  /* ---------- 1. Mobilmeny ---------- */
  var knapp = document.querySelector(".menyknapp");
  var meny = document.getElementById("huvudmeny");
  if (knapp && meny) {
    knapp.addEventListener("click", function () {
      var oppen = knapp.getAttribute("aria-expanded") === "true";
      knapp.setAttribute("aria-expanded", String(!oppen));
      meny.classList.toggle("oppen", !oppen);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && meny.classList.contains("oppen")) {
        knapp.setAttribute("aria-expanded", "false");
        meny.classList.remove("oppen");
        knapp.focus();
      }
    });
  }

  /* ---------- 2. Kontaktformulär ---------- */
  var form = document.getElementById("kontaktformular");
  if (!form) return;

  var falt = form.querySelector("fieldset");
  var info = document.getElementById("formular-info");
  var fel = document.getElementById("formular-fel");
  var skickaKnapp = form.querySelector("button[type=submit]");

  // Platshållaren finns kvar → formuläret är inte aktiverat än.
  if (form.getAttribute("action").indexOf("FORMSPREE-ID") !== -1) {
    info.hidden = false;
    falt.disabled = true;
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    return;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    fel.hidden = true;
    skickaKnapp.disabled = true;
    var originalText = skickaKnapp.textContent;
    skickaKnapp.textContent = "Skickar …";

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    })
      .then(function (svar) {
        if (svar.ok) {
          window.location.href = "tack.html";
        } else {
          throw new Error("Formspree svarade " + svar.status);
        }
      })
      .catch(function () {
        fel.hidden = false;
        fel.focus();
        skickaKnapp.disabled = false;
        skickaKnapp.textContent = originalText;
      });
  });
})();
