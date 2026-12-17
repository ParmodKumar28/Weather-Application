const ALIASES = { usa: "US", america: "US", uk: "GB", england: "GB", uae: "AE", turkey: "TR" };

const normalise = (name) => name.trim().toLowerCase().replace(/&/g, "and");

// Built from the browser's own region names, so no country list has to be maintained.
const buildCountryCodes = () => {
  const names = new Intl.DisplayNames(["en"], { type: "region", fallback: "none" });
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const codes = new Map(Object.entries(ALIASES));

  letters.forEach((first) =>
    letters.forEach((second) => {
      // Canonicalising replaces retired codes ("DD") with current ones ("DE").
      const code = new Intl.Locale(`und-${first}${second}`).region;
      const name = names.of(code);
      if (name) codes.set(normalise(name), code);
    })
  );
  return codes;
};

const COUNTRY_CODES = buildCountryCodes();

export const getCountryCode = (term) => COUNTRY_CODES.get(normalise(term));
