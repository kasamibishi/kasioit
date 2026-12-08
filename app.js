/* Tabs, language switch and WhatsApp links. Writes text with textContent only. */
(() => {
  "use strict";

  const { LANGS, t, storeLang, trackFromHash } = window.Kasio;
  const root = document.documentElement;
  const WHATSAPP_URL = "https://wa.me/38975221452?text=";
  const TRANSLATABLE_ATTRIBUTES = new Set(["alt", "aria-label", "content"]);

  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const langButtons = [...document.querySelectorAll("[data-lang]")];

  let lang = root.lang;

  const formatNumber = (value) =>
    String(value).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "en" ? "," : ".");

  const formatMkd = (mkd) => `${formatNumber(mkd)} ${t(lang, "common.currency")}`;
  const formatPrice = (mkd, eur) => `${formatMkd(mkd)} / €${eur}`;

  // A replacer function keeps "$" sequences in values from being interpreted.
  const fill = (template, values) =>
    template.replace(/\{(\w+)\}/g, (match, name) => (Object.prototype.hasOwnProperty.call(values, name) ? values[name] : match));

  const renderText = () => {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const text = t(lang, element.dataset.i18n);
      if (text === undefined) return;
      const { mkd, eur } = element.dataset;
      element.textContent = mkd === undefined ? text : fill(text, { price: formatPrice(mkd, eur) });
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
      element.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attribute, key] = pair.split(":");
        const text = t(lang, key);
        if (TRANSLATABLE_ATTRIBUTES.has(attribute) && text !== undefined) {
          element.setAttribute(attribute, text);
        }
      });
    });

    document.querySelectorAll("[data-money]").forEach((element) => {
      const { mkd, eur } = element.closest("[data-mkd]").dataset;
      element.textContent = element.dataset.money === "mkd" ? formatMkd(mkd) : `€${eur}`;
    });
  };

  const buildMessage = (link) => {
    // "wa.general" follows whichever track is showing.
    const key = link.dataset.wa === "wa.general" ? `wa.general.${root.dataset.track}` : link.dataset.wa;
    const values = {};
    const row = link.closest(".ledger__row");

    if (link.dataset.service) values.service = t(lang, link.dataset.service);
    if (row?.dataset.mkd) values.price = formatPrice(row.dataset.mkd, row.dataset.eur);
    if (row?.dataset.recurringMkd) {
      values.recurring = formatPrice(row.dataset.recurringMkd, row.dataset.recurringEur);
    }

    return fill(t(lang, key), values);
  };

  const renderLinks = () => {
    document.querySelectorAll("[data-wa]").forEach((link) => {
      link.href = WHATSAPP_URL + encodeURIComponent(buildMessage(link));
    });
  };

  const setTrack = (track) => {
    root.dataset.track = track;
    tabs.forEach((tab) => {
      const selected = tab.dataset.track === track;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    renderLinks();
  };

  const selectTab = (tab) => {
    // replaceState: deep-linkable without trapping the back button, and no scroll jump.
    window.history.replaceState(null, "", tab.dataset.hash);
    setTrack(tab.dataset.track);
  };

  const renderLang = () => {
    root.lang = lang;
    langButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });
    renderText();
    renderLinks();
  };

  const setLang = (next) => {
    if (!LANGS.includes(next)) return;
    lang = next;
    storeLang(next);

    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(null, "", url);

    renderLang();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (event) => {
      const target = {
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      tabs[target].focus();
      selectTab(tabs[target]);
    });
  });

  langButtons.forEach((button) => {
    button.addEventListener("click", () => setLang(button.dataset.lang));
  });

  // Only the two track hashes switch tabs; "#main" from the skip link is ignored.
  window.addEventListener("hashchange", () => {
    const track = trackFromHash();
    if (!track) return;
    setTrack(track);
    window.scrollTo(0, 0);
  });

  setTrack(root.dataset.track);
  renderLang();
})();
