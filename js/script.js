/* =========================================================
   KAFÉ HÖRNET – script.js
   1. Mobilmeny (alla sidor)
   2. Bokningsformulär (booking.html)
   3. Menyfilter (menu.html)           
   ========================================================= */

/* ========== 1. MOBILMENY ========== */

// Hämta knappen och menyn från HTML-sidan
const menyknapp = document.querySelector(".menyknapp");
const huvudmeny = document.querySelector("#huvudmeny");

// När man klickar på knappen...
menyknapp.addEventListener("click", function () {
  // ...lägg till klassen "oppen" om den saknas, ta bort den om den finns
  const arOppen = huvudmeny.classList.toggle("oppen");

  // Berätta för skärmläsare om menyn är öppen eller stängd
  menyknapp.setAttribute("aria-expanded", arOppen);
});

/* ========== 2. BOKNINGSFORMULÄR (booking.html) ========== */

// Hämta formuläret. På de andra sidorna finns det inte (då blir det null).
const formular = document.querySelector("#bokningsformular");

// Allt härinne körs bara om vi är på bokningssidan
if (formular) {
  // Hämta alla fält, den dolda bokningsdelen och bekräftelserutan
  const bokningsdel = document.querySelector("#bokningsdel");
  const bekraftelse = document.querySelector("#bekraftelse");
  const namnFalt = document.querySelector("#namn");
  const epostFalt = document.querySelector("#epost");
  const datumFalt = document.querySelector("#datum");
  const tidFalt = document.querySelector("#tid");
  const antalFalt = document.querySelector("#antal");

  /* ----- Funktion: visa ett fel under ett fält ----- */
  function visaFel(falt, text) {
    falt.classList.add("fel");
    document.querySelector("#" + falt.id + "-fel").textContent = text;
  }

  /* ----- Funktion: ta bort fel från ett fält ----- */
  function rensaFel(falt) {
    falt.classList.remove("fel");
    document.querySelector("#" + falt.id + "-fel").textContent = "";
  }

  /* ----- När man klickar på "Skicka bokning" ----- */
  formular.addEventListener("submit", function (event) {
    // Stoppa sidan från att laddas om
    event.preventDefault();

    // Anta att allt är rätt tills vi hittar ett fel
    let alltOk = true;

    // Hämta det användaren skrev (trim() tar bort mellanslag i början och slutet)
    const namn = namnFalt.value.trim();
    const epost = epostFalt.value.trim();
    const datum = datumFalt.value;
    const tid = tidFalt.value;
    const antal = Number(antalFalt.value);

    /* --- Kontrollera NAMN --- */
    if (namn === "") {
      visaFel(namnFalt, "Fyll i ditt namn");
      alltOk = false;
    } else {
      rensaFel(namnFalt);
    }

    /* --- Kontrollera E-POST (måste se ut som något@något.något) --- */
    const epostMonster = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!epostMonster.test(epost)) {
      visaFel(epostFalt, "Fyll i en giltig e-postadress");
      alltOk = false;
    } else {
      rensaFel(epostFalt);
    }

    /* --- Kontrollera DATUM --- */
    if (datum === "") {
      visaFel(datumFalt, "Välj ett datum");
      alltOk = false;
    } else {
      rensaFel(datumFalt);
    }

    /* --- Kontrollera ANTAL PERSONER (heltal mellan 1 och 8) --- */
    if (
      antalFalt.value === "" ||
      !Number.isInteger(antal) ||
      antal < 1 ||
      antal > 8
    ) {
      visaFel(antalFalt, "Ange 1–8 personer");
      alltOk = false;
    } else {
      rensaFel(antalFalt);
    }

    /* --- Om allt är rätt: visa bekräftelsen --- */
    if (alltOk) {
      // Skriv bekräftelsetexten med det användaren fyllde i
      bekraftelse.textContent =
        "Tack " +
        namn +
        "! Vi har tagit emot din bokning för " +
        antal +
        " personer den " +
        datum +
        " kl " +
        tid +
        ". Du får en bekräftelse på " +
        epost +
        ".";

      bokningsdel.hidden = true; // dölj formuläret
      bekraftelse.hidden = false; // visa den gröna rutan
    }
  });
}
/* ========== 3. MENYFILTER (menu.html) ========== */

// Hämta alla filterknappar och alla avdelningar (Kaffe, Bakat, Lunch)
const filterknappar = document.querySelectorAll(".filterknapp");
const avdelningar = document.querySelectorAll(".avdelning");

// Gå igenom varje knapp och lägg till en klick-lyssnare
filterknappar.forEach(function (knapp) {
  knapp.addEventListener("click", function () {
    // Vilket filter har knappen? ("alla", "kaffe", "bakat" eller "lunch")
    const valt = knapp.dataset.filter;

    // Flytta den mörka markeringen till knappen man klickade på
    filterknappar.forEach(function (k) {
      k.classList.remove("aktiv");
    });
    knapp.classList.add("aktiv");

    // Visa eller dölj varje avdelning
    avdelningar.forEach(function (avdelning) {
      if (valt === "alla" || avdelning.dataset.kategori === valt) {
        avdelning.hidden = false; // visa
      } else {
        avdelning.hidden = true; // dölj
      }
    });
  });
});
