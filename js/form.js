(function () {
  var form = document.getElementById("soumission");
  if (!form) return;

  // Clés autorisées seulement. Le texte de l'adresse web n'est jamais affiché.
  var services = {
    exterieur: "Peinture extérieure résidentielle",
    metal: "Escaliers, rampes et métal",
    terrasse: "Terrasses et balcons",
    couleurs: "Conseil de couleurs et transformation"
  };

  var select = document.getElementById("service");
  var date = document.getElementById("date");
  var errors = document.getElementById("form-errors");
  var chosen = document.getElementById("service-choisi");
  var nextUrl = form.querySelector("[name='_next']");

  var params = new URLSearchParams(window.location.search);
  var key = params.get("service");
  if (key && Object.prototype.hasOwnProperty.call(services, key)) {
    select.value = services[key];
    chosen.textContent = "Service choisi : " + services[key] + ".";
  }

  function iso(day) {
    var local = new Date(day.getTime() - day.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  }

  var today = new Date();
  var max = new Date(today);
  max.setFullYear(max.getFullYear() + 2);
  date.min = iso(today);
  date.max = iso(max);

  function checkDate() {
    date.setCustomValidity("");
    if (date.value && (date.value < date.min || date.value > date.max)) {
      date.setCustomValidity("Choisissez une date entre aujourd'hui et les deux prochaines années.");
    }
  }

  date.addEventListener("input", checkDate);

  // Des espaces seuls ne comptent pas comme une réponse.
  function checkText() {
    form.querySelectorAll(".fields [minlength]").forEach(function (field) {
      var tooShort = field.value && field.value.trim().length < field.minLength;
      field.setCustomValidity(tooShort ? "le texte est trop court." : "");
    });
  }

  function labelFor(field) {
    if (field.getAttribute("data-label")) return field.getAttribute("data-label");
    var label = form.querySelector('label[for="' + field.id + '"]');
    if (!label) return "Ce champ";
    return label.textContent.replace(/\s+/g, " ").trim();
  }

  function reason(field) {
    if (field.validity.valueMissing) return "ce champ est obligatoire.";
    if (field.validity.typeMismatch) return "le format n'est pas valide.";
    if (field.validity.tooShort) return "le texte est trop court.";
    if (field.validity.tooLong) return "le texte est trop long.";
    if (field.validity.patternMismatch) return "inscrivez au moins 10 chiffres, sans lettres.";
    if (field.validity.customError) return field.validationMessage;
    return "vérifiez cette information.";
  }

  form.addEventListener("invalid", function (event) {
    event.preventDefault();
    var field = event.target;
    field.setAttribute("aria-invalid", "true");
    var item = document.createElement("li");
    item.textContent = labelFor(field) + " : " + reason(field);
    errors.appendChild(item);
  }, true);

  form.querySelector("[type='submit']").addEventListener("click", function () {
    checkDate();
    checkText();
    errors.replaceChildren();
    form.querySelectorAll("[aria-invalid]").forEach(function (field) {
      field.removeAttribute("aria-invalid");
    });
    setTimeout(function () {
      if (errors.childElementCount > 0) errors.focus();
    }, 0);
  });

  form.addEventListener("submit", function (event) {
    var honey = form.querySelector("[name='_honey']");
    if (honey && honey.value) {
      event.preventDefault();
      return;
    }

    var merci = new URL("merci.html", window.location.href);
    if (nextUrl && (merci.protocol === "http:" || merci.protocol === "https:")) {
      nextUrl.value = merci.href;
    }
  });
})();
