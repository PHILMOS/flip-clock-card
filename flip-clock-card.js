/**
 * Flip Clock Card - horloge à volets pour Home Assistant
 * Chiffres dérivés de la police Anton (SIL Open Font License 1.1).
 */
const DIGITS = [
  "M0 96.7Q-17.7 96.7 -27.4 83.2Q-37 69.8 -37 44.4V-41.3Q-37 -68 -27.8 -82.3Q-18.7 -96.6 0 -96.6Q18.7 -96.6 27.9 -82.3Q37 -68 37 -41.3V44.4Q37 69.8 27.4 83.2Q17.8 96.7 0 96.7ZM0 61.8Q3.3 61.8 5.1 57.8Q6.9 53.8 6.9 48.8V-44.9Q6.9 -51.6 5.8 -56.6Q4.8 -61.7 0 -61.7Q-4.8 -61.7 -5.8 -56.6Q-6.9 -51.6 -6.9 -44.9V48.8Q-6.9 53.8 -5 57.8Q-3.2 61.8 0 61.8Z",
  "M-6.2 95V-51.3Q-9 -46.7 -14 -43.8Q-19 -40.9 -23.5 -40.9V-71.3Q-19.3 -72.1 -14.4 -75Q-9.6 -77.8 -5.4 -82.9Q-1.2 -87.9 1 -95H23.5V95Z",
  "M-36.6 95V85.9Q-36.6 71.8 -33.3 60.5Q-30.1 49.3 -25.1 39.6Q-20 29.9 -14.3 20.7Q-8.9 11.6 -3.9 2Q1.1 -7.5 4.2 -18.7Q7.3 -29.8 7.3 -43.8Q7.3 -50.4 5.9 -55.2Q4.4 -60 -0.2 -60Q-7.2 -60 -7.2 -43.1V-19.9H-36.6Q-36.6 -22.4 -36.8 -25.5Q-36.9 -28.6 -36.9 -31.6Q-36.9 -52.1 -33.7 -66.4Q-30.5 -80.7 -22.5 -88.1Q-14.4 -95.6 0.2 -95.6Q17.6 -95.6 27.2 -82.4Q36.9 -69.1 36.9 -44.5Q36.9 -27.8 33.7 -15.2Q30.5 -2.6 25.3 7.7Q20 18 13.8 28.2Q9.3 35.4 5.2 43Q1 50.5 -2.2 59.2H35.9V95Z",
  "M-1.3 97.2Q-19.8 97.2 -28.2 83.9Q-36.6 70.6 -36.6 43.9V24H-7.9V44Q-7.9 51.5 -6.6 56.8Q-5.2 62 -0.3 62Q4.6 62 6 56.3Q7.3 50.7 7.3 37.8V33.1Q7.3 23.3 4.9 15.9Q2.5 8.6 -4.6 8.6Q-5.5 8.6 -6.2 8.6Q-6.8 8.7 -7.3 8.8V-25.3Q-0.1 -25.3 3.7 -29.7Q7.5 -34 7.5 -44.3Q7.5 -60.4 0.7 -60.4Q-3.7 -60.4 -5.3 -55.7Q-6.8 -51 -6.8 -43.8V-38H-35.7Q-35.8 -39.3 -35.8 -41.2Q-35.9 -43 -35.9 -44.7Q-35.9 -70.8 -26.9 -83Q-17.9 -95.2 0.6 -95.2Q36.3 -95.2 36.3 -44.7Q36.3 -30.7 33.5 -21.6Q30.7 -12.5 23.2 -8.8Q29.1 -4.9 32 1.1Q34.9 7.2 35.7 16.1Q36.6 25.1 36.6 37.8Q36.6 66.3 27.8 81.7Q19.1 97.2 -1.3 97.2Z",
  "M2.7 95.1V65H-38.7V35.3L-12.3 -95H31.2V33.3H38.7V65H31.2V95.1ZM-13.8 33.3H2.7V-62.4Z",
  "M-0.4 97.7Q-16.6 97.7 -26.8 86.9Q-37 76 -37 53.6V25.3H-7.9V41.6Q-7.9 46.7 -7.5 51.4Q-7 56.2 -5.4 59.2Q-3.9 62.2 -0.4 62.2Q4.1 62.2 5.5 58Q6.9 53.9 6.9 47.4V10.1Q6.9 5.4 6.5 0.9Q6.1 -3.6 4.6 -6.6Q3.1 -9.7 -0.3 -9.7Q-8.2 -9.7 -8.2 6H-33.9V-95H32.8V-59.4H-7.3V-32.6Q-5.3 -36.1 -1.7 -38.7Q1.8 -41.4 6.6 -41.4Q16.1 -41.4 22.1 -36.4Q28.1 -31.5 31.3 -22.6Q34.5 -13.8 35.7 -2.1Q37 9.5 37 22.9Q37 40.1 35.7 53.8Q34.3 67.6 30.5 77.4Q26.6 87.2 19.2 92.5Q11.8 97.7 -0.4 97.7Z",
  "M0.6 96.7Q-13.9 96.7 -22.1 90Q-30.3 83.2 -33.7 69.6Q-37.1 56.1 -37.1 35.8V-15.6Q-37.1 -35.3 -35.8 -50.4Q-34.6 -65.5 -30.7 -75.8Q-26.8 -86 -19.1 -91.3Q-11.4 -96.6 1.4 -96.6Q10.2 -96.6 17.9 -92.5Q25.5 -88.3 30.2 -80.1Q34.9 -71.8 34.9 -59.4V-38.9H7.9V-42.8Q7.9 -47.5 7.6 -52.3Q7.2 -57 5.8 -60.2Q4.4 -63.3 1 -63.3Q-3.7 -63.3 -5.6 -59.8Q-7.4 -56.3 -7.4 -49.7V-11.6Q-5.4 -16.7 -1.4 -19.7Q2.5 -22.8 8.3 -22.8Q19.8 -22.8 26.1 -16.5Q32.3 -10.2 34.7 2.3Q37.1 14.8 37.1 33.6Q37.1 52.6 33.7 66.8Q30.3 81 22.3 88.9Q14.3 96.7 0.6 96.7ZM-0.4 61.8Q4.5 61.8 5.5 56.1Q6.4 50.4 6.4 41.6V26.3Q6.4 10.7 0 10.7Q-7.4 10.7 -7.4 24.2V47.7Q-7.4 61.8 -0.4 61.8Z",
  "M-29.3 94.9Q-28 68.4 -23.8 45.3Q-19.6 22.2 -14.1 2.3Q-8.7 -17.6 -3.6 -34.3L4.2 -59.8H-35.3V-95H35.3V-74.3Q35.3 -62.8 32.5 -51.2Q29.7 -39.5 25.2 -25.5Q15.3 4.9 9.5 35.1Q3.7 65.2 2.3 94.9Z",
  "M0 97Q-19.7 97 -28.1 81.7Q-36.5 66.4 -36.5 38.4V25.7Q-36.5 11.3 -34 2.3Q-31.4 -6.6 -24.6 -11.4Q-31 -14.9 -33.7 -23.3Q-36.4 -31.7 -36.4 -44.1V-49Q-36.4 -74.3 -27.1 -85.8Q-17.8 -97.3 0 -97.3Q18.3 -97.3 27.3 -85.5Q36.4 -73.6 36.4 -47.5Q36.4 -33.8 34 -24.5Q31.6 -15.3 24.5 -11.2Q32.1 -5.9 34.3 2.7Q36.5 11.3 36.5 25.7V38.4Q36.5 66.4 28.1 81.7Q19.7 97 0 97ZM0 -27.4Q7.4 -27.4 7.4 -45.5Q7.4 -51.5 5.8 -56.9Q4.3 -62.3 0 -62.3Q-4.3 -62.3 -5.8 -56.9Q-7.4 -51.5 -7.4 -45.5Q-7.4 -27.4 0 -27.4ZM0 59.5Q7.6 59.5 7.6 42.8V25.4Q7.6 16.8 5.9 11.9Q4.2 7.1 0 7.1Q-4.4 7.1 -6 11.9Q-7.5 16.8 -7.5 25.4V42.8Q-7.5 59.5 0 59.5Z",
  "M-1.4 96.7Q-10.2 96.7 -17.9 92.6Q-25.5 88.4 -30.2 80.1Q-34.9 71.8 -34.9 59.5V39H-7.9V42.9Q-7.9 47.6 -7.6 52.4Q-7.2 57.1 -5.8 60.3Q-4.3 63.4 -1 63.4Q3.7 63.4 5.6 59.9Q7.4 56.4 7.4 49.8V11.7Q5.4 16.7 1.4 19.8Q-2.5 22.9 -8.3 22.9Q-19.8 22.9 -26 16.6Q-32.3 10.3 -34.7 -2.2Q-37.1 -14.7 -37.1 -33.5Q-37.1 -52.5 -33.7 -66.7Q-30.3 -80.9 -22.3 -88.7Q-14.3 -96.6 -0.6 -96.6Q14 -96.6 22.2 -89.9Q30.3 -83.1 33.7 -69.6Q37.1 -56.1 37.1 -35.7V15.7Q37.1 35.4 35.8 50.5Q34.6 65.7 30.7 75.9Q26.8 86.2 19.1 91.4Q11.4 96.7 -1.4 96.7ZM0 -10.6Q7.4 -10.6 7.4 -24.1V-47.6Q7.4 -61.7 0.4 -61.7Q-4.5 -61.7 -5.5 -56Q-6.4 -50.3 -6.4 -41.5V-26.2Q-6.4 -10.6 0 -10.6Z",
];

const VERSION = "1.12.1";
const FLIP_MS = 600;
// Avec un volet par chiffre : largeur d'un volet et espace entre les deux, en em.
const SPLIT_WIDTH = 0.56;
const SPLIT_GAP = 0.04;
const HOLD_MS = 500;
const DOUBLE_TAP_MS = 250;
const SVG_NS = "http://www.w3.org/2000/svg";

// Jetons de date_format ; le texte entre [crochets] est affiché tel quel.
const DATE_TOKENS = /\[([^\]]*)\]|YYYY|YY|MMMM|MMM|MM|M|dddd|ddd|DD|D/g;

// Polices proposées dans l'éditeur visuel (label : clé de traduction ou nom).
const FONTS = [
  { value: "sans-serif", label: "font_sans" },
  { value: "serif", label: "font_serif" },
  { value: "monospace", label: "font_mono" },
  { value: "cursive", label: "font_cursive" },
  { value: "Impact, 'Arial Narrow', sans-serif", label: "Impact" },
  { value: "Georgia, serif", label: "Georgia" },
  { value: "'Courier New', monospace", label: "Courier New" },
];

// Couleurs de chaque thème ; ce qui manque vient de DEFAULTS.
const THEMES = {
  classic: {},
  white: { card_color: "#f2f2f2", digit_color: "#262626" },
  orange: { card_color: "#d9541e", digit_color: "#fff3e0" },
  red: { card_color: "#a31621", digit_color: "#ffffff" },
  transparent: { card_color: "transparent", digit_color: "var(--primary-text-color, #333)" },
};

const DEFAULTS = {
  split_digits: false,
  info_entities: [],
  info_names: false,
  info_size: 100,
  info_color: "var(--primary-text-color, #333)",
  night_mode: "off",
  night_start: "22:00",
  night_end: "07:00",
  night_brightness: 40,
  clock_theme: "classic",
  show_date: false,
  date_format: "dddd D MMMM YYYY",
  date_size: 100,
  date_color: "var(--primary-text-color, #333)",
  show_seconds: true,
  time_format: "24",
  leading_zero: true,
  animation: true,
  background: false,
  max_width: 600,
  card_color: "#2b2b2b",
  digit_size: 100,
  digit_color: "#e8e6e8",
  separator_color: "var(--primary-text-color, #333)",
};

// Toutes les dimensions sont en em : 1em = hauteur d'un volet.
const STYLE = `
  :host { display: block; }
  ha-card { display: block; padding: 16px; box-sizing: border-box; }
  ha-card.bare { background: none; border: none; box-shadow: none; backdrop-filter: none; }
  ha-card.action { cursor: pointer; user-select: none; -webkit-user-select: none;
                   -webkit-touch-callout: none; touch-action: manipulation; }
  ha-card.action:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); }
  .face { transition: filter 1s; }
  .night .face { filter: brightness(var(--fc-night)); }
  .date { margin-bottom: .12em; text-align: center; line-height: 0; color: var(--fc-date); }
  .date span { display: inline-block; line-height: 1.2; font-weight: 500; white-space: nowrap; }
  .info { display: flex; flex-wrap: wrap; justify-content: center; margin-top: .14em; color: var(--fc-info); }
  .info > div { display: flex; flex-wrap: wrap; justify-content: center; gap: .4em 1.2em; max-width: 100%;
                font-size: calc(.15em * var(--fc-info-size)); }
  .info button { display: inline-flex; align-items: center; gap: .35em; max-width: 100%; margin: 0; padding: 0;
                 border: 0; background: none; color: inherit; font: inherit; font-weight: 500;
                 line-height: 1.4; text-align: left; cursor: pointer; }
  .info button:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
  .info button.missing { opacity: .5; }
  .info ha-state-icon { flex: none; display: flex; --mdc-icon-size: 1.3em; --ha-icon-size: 1.3em; }
  .clock { display: flex; justify-content: center; align-items: center; margin: 0 auto; }
  .sep { width: .37em; display: flex; flex-direction: column; align-items: center; gap: .3em; }
  .sep i { width: .098em; height: .098em; background: var(--fc-sep); }
  .group { display: flex; gap: ${SPLIT_GAP}em; }
  .unit { position: relative; width: 1em; height: 1em; border-radius: .085em;
          box-shadow: 0 .015em .035em rgba(0,0,0,.55); perspective: 4em; }
  .half { position: absolute; left: 0; width: 100%; height: 50%; overflow: hidden;
          background-color: var(--fc-card); backface-visibility: hidden; }
  .half svg { position: absolute; left: 0; width: 1em; height: 1em; fill: var(--fc-digit); }
  .top { top: 0; border-radius: .085em .085em 0 0; transform-origin: 50% 100%;
         background-image: linear-gradient(rgba(0,0,0,.28), rgba(0,0,0,.02)); }
  .top svg { top: 0; }
  .bottom { bottom: 0; border-radius: 0 0 .085em .085em; transform-origin: 50% 0;
            background-image: linear-gradient(rgba(255,255,255,.02), rgba(255,255,255,.06)); }
  .bottom svg { bottom: 0; }
  .half text { font-weight: 700; font-synthesis: none; letter-spacing: 0; text-anchor: middle; }
  .half::after { content: ""; position: absolute; inset: 0; background: #000; opacity: 0; }
  .flap { visibility: hidden; }
  .flip .flap { visibility: visible; }
  .flip .flap.top { animation: fall ${FLIP_MS / 2}ms ease-in both; }
  .flip .flap.bottom { animation: land ${FLIP_MS / 2}ms ${FLIP_MS / 2}ms ease-out both; }
  .flip .flap.top::after { animation: shade ${FLIP_MS / 2}ms ease-in both; }
  .flip .flap.bottom::after { animation: shade ${FLIP_MS / 2}ms ${FLIP_MS / 2}ms ease-out reverse both; }
  @keyframes fall { from { transform: rotateX(0); } to { transform: rotateX(-90deg); } }
  @keyframes land { from { transform: rotateX(90deg); } to { transform: rotateX(0); } }
  @keyframes shade { from { opacity: 0; } to { opacity: .5; } }
  /* Thème transparent : pas de décor, et les volets fixes s'effacent derrière le volet mobile. */
  .clear .unit { box-shadow: none; }
  .clear .half { background-image: none; }
  .clear .half::after, .clear .seam, .clear .hinge { display: none; }
  .clear .flip .top:not(.flap) { animation: gone ${FLIP_MS / 2}ms; }
  .clear .flip .bottom:not(.flap) { animation: gone ${FLIP_MS / 2}ms ${FLIP_MS / 2}ms forwards; }
  @keyframes gone { from, to { visibility: hidden; } }
  .seam { position: absolute; left: 0; right: 0; top: 50%; height: .02em; margin-top: -.01em;
          background: linear-gradient(#151515 55%, #777 55%); }
  .hinge { position: absolute; top: 50%; width: .06em; height: .27em; margin-top: -.135em;
           background: linear-gradient(#1a1a1a 0 5%, #b9b3b3 5%, #f4f0f0 22%, #a59f9f 40%,
             #444 42%, #777 50%, #333 58%, #a59f9f 60%, #f4f0f0 76%, #b9b3b3 95%, #1a1a1a 95%); }
  .split .unit, .split .half svg { width: ${SPLIT_WIDTH}em; }
  .split .hinge { width: .045em; }
  .hinge.l { left: 0; } .hinge.r { right: 0; }
`;

const COLORS = [
  "card_color",
  "digit_color",
  "seconds_card_color",
  "seconds_digit_color",
  "separator_color",
  "date_color",
  "info_color",
];

const NIGHT_COLORS = ["night_card_color", "night_digit_color"];
const ALL_COLORS = [...COLORS, ...NIGHT_COLORS];
const NIGHT_MODES = ["off", "schedule", "sun", "entity"];

const TRANSLATIONS = {
  fr: {
    section_time: "Heure",
    section_date: "Date",
    section_look: "Apparence",
    section_info: "Ligne d'information",
    info_entities: "Entités affichées sous l'heure",
    info_names: "Afficher les noms",
    info_size: "Taille du texte",
    info_color: "Ligne d'information",
    section_night: "Mode nuit",
    night_mode: "Activation",
    night_off: "Désactivé",
    night_schedule: "Selon l'heure",
    night_sun: "Du coucher au lever du soleil",
    night_entity_mode: "Selon une entité",
    night_start: "Début",
    night_end: "Fin",
    night_entity: "Entité (nuit quand elle est activée)",
    night_brightness: "Luminosité",
    night_card_color: "Volets la nuit",
    night_digit_color: "Chiffres la nuit",
    section_actions: "Actions",
    entity: "Entité (pour « Basculer » et « Plus d'infos »)",
    tap_action: "Appui simple",
    hold_action: "Appui long",
    double_tap_action: "Double appui",
    section_colors: "Couleurs",
    section_fonts: "Polices et tailles",
    clock_theme: "Thème de l'horloge",
    theme_classic: "Noir classique",
    theme_white: "Blanc",
    theme_orange: "Rétro orange",
    theme_red: "Rouge aéroport",
    theme_transparent: "Transparent",
    show_seconds: "Afficher les secondes",
    leading_zero: "Zéro devant l'heure (09)",
    time_format: "Format de l'heure",
    hours_24: "24 heures",
    hours_12: "12 heures",
    time_zone: "Fuseau horaire (ex. Europe/Paris)",
    show_date: "Afficher la date au-dessus de l'heure",
    date_format: "Format de la date (ex. dddd D MMMM YYYY)",
    animation: "Animation des volets",
    background: "Fond de la carte",
    split_digits: "Un volet par chiffre",
    max_width: "Largeur maximale",
    card_color: "Volets",
    digit_color: "Chiffres",
    seconds_card_color: "Volet des secondes",
    seconds_digit_color: "Chiffres des secondes",
    separator_color: "Deux-points",
    date_color: "Date",
    digit_font: "Police des chiffres",
    digit_size: "Taille des chiffres",
    date_font: "Police de la date",
    date_size: "Taille de la date",
    font_sans: "Sans empattement",
    font_serif: "Avec empattements",
    font_mono: "Chasse fixe",
    font_cursive: "Manuscrite",
    reset: "Rétablir la couleur du thème :",
  },
  en: {
    section_time: "Time",
    section_date: "Date",
    section_look: "Appearance",
    section_info: "Information line",
    info_entities: "Entities shown below the time",
    info_names: "Show names",
    info_size: "Text size",
    info_color: "Information line",
    section_night: "Night mode",
    night_mode: "Activation",
    night_off: "Off",
    night_schedule: "On a schedule",
    night_sun: "From sunset to sunrise",
    night_entity_mode: "Based on an entity",
    night_start: "Start",
    night_end: "End",
    night_entity: "Entity (night when it is on)",
    night_brightness: "Brightness",
    night_card_color: "Flaps at night",
    night_digit_color: "Digits at night",
    section_actions: "Actions",
    entity: "Entity (for \"Toggle\" and \"More info\")",
    tap_action: "Tap",
    hold_action: "Hold",
    double_tap_action: "Double tap",
    section_colors: "Colors",
    section_fonts: "Fonts and sizes",
    clock_theme: "Clock theme",
    theme_classic: "Classic black",
    theme_white: "White",
    theme_orange: "Retro orange",
    theme_red: "Airport red",
    theme_transparent: "Transparent",
    show_seconds: "Show seconds",
    leading_zero: "Leading zero (09)",
    time_format: "Time format",
    hours_24: "24-hour",
    hours_12: "12-hour",
    time_zone: "Time zone (e.g. Europe/Paris)",
    show_date: "Show the date above the time",
    date_format: "Date format (e.g. dddd D MMMM YYYY)",
    animation: "Flip animation",
    background: "Card background",
    split_digits: "One flap per digit",
    max_width: "Maximum width",
    card_color: "Flaps",
    digit_color: "Digits",
    seconds_card_color: "Seconds flap",
    seconds_digit_color: "Seconds digits",
    separator_color: "Colons",
    date_color: "Date",
    digit_font: "Digit font",
    digit_size: "Digit size",
    date_font: "Date font",
    date_size: "Date size",
    font_sans: "Sans serif",
    font_serif: "Serif",
    font_mono: "Monospace",
    font_cursive: "Handwriting",
    reset: "Restore the theme color:",
  },
};

const isSet = (value) => value !== undefined && value !== null && value !== "";
const toHex = (rgb) => `#${rgb.map((v) => v.toString(16).padStart(2, "0")).join("")}`;

// Accepte une entité seule ou une liste, sous forme d'identifiants ou d'objets { entity, … }.
const infoItems = (value) =>
  (Array.isArray(value) ? value : value ? [value] : []).map((item) =>
    typeof item === "string" ? { entity: item } : item
  );

// ha-form et ha-state-icon sont chargés à la demande par Home Assistant :
// ouvrir l'éditeur d'une carte native suffit à les obtenir.
const loadElement = async (name) => {
  if (customElements.get(name)) return;
  const helpers = await window.loadCardHelpers?.();
  const card = await helpers?.createCardElement({ type: "entities", entities: [] });
  await card?.constructor.getConfigElement?.();
  await customElements.whenDefined(name);
};

// YAML lit off/on comme des booléens.
const nightMode = (value) => (value === false ? "off" : value === true ? "schedule" : value);

// "22:00" ou "22:00:00" en minutes. YAML 1.1 peut aussi fournir un nombre (base 60).
const toMinutes = (value) => {
  if (typeof value === "number") return value < 1440 ? value : Math.floor(value / 60);
  const match = /^(\d{1,2}):(\d{2})(:\d{2})?$/.exec(value);
  const minutes = match ? Number(match[1]) * 60 + Number(match[2]) : NaN;
  return match && Number(match[2]) < 60 && minutes < 1440 ? minutes : NaN;
};

// Ordre de priorité : réglages de l'utilisateur, puis thème, puis valeurs par défaut.
const baseConfig = (theme) => ({ ...DEFAULTS, ...THEMES[theme || DEFAULTS.clock_theme] });

class FlipClockCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `
      <style>
        .reset { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 16px;
                 color: var(--secondary-text-color); font-size: 14px; }
        .reset[hidden] { display: none; }
        button { font: inherit; color: var(--primary-text-color); background: none; cursor: pointer;
                 border: 1px solid var(--divider-color); border-radius: 16px; padding: 6px 12px; }
      </style>
      <div class="form"></div><div class="reset" hidden></div><span hidden></span>`;
  }

  setConfig(config) {
    this._config = config;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._form) this._form.hass = hass;
    const language = hass?.locale?.language || hass?.language || "en";
    const lang = language.startsWith("fr") ? "fr" : "en";
    if (lang !== this._lang) {
      this._lang = lang;
      this._schema = null;
      this._render();
    }
  }

  async connectedCallback() {
    if (!this._form) {
      await loadElement("ha-form");
      if (this._form) return;
      this._form = document.createElement("ha-form");
      this._form.computeLabel = (field) => this._t(field.name);
      this._form.addEventListener("value-changed", (ev) => {
        ev.stopPropagation();
        this._valueChanged(ev.detail.value);
      });
      this.shadowRoot.querySelector(".form").append(this._form);
    }
    this._render();
  }

  _t(key) {
    return TRANSLATIONS[this._lang || "en"][key] || key;
  }

  _buildSchema(night) {
    const t = (key) => this._t(key);
    const field = (type, options = {}) => (name) => ({ name, selector: { [type]: options } });
    const bool = field("boolean");
    const text = field("text");
    const color = field("color_rgb");
    const time = field("time", { no_second: true });
    const action = field("ui_action", { default_action: "none" });
    const number = (name, min, max, step, unit) =>
      field("number", { min, max, step, mode: "box", unit_of_measurement: unit })(name);
    const select = (name, options, custom = false) =>
      field("select", { mode: "dropdown", custom_value: custom, options })(name);
    const fonts = FONTS.map(({ value, label }) => ({ value, label: t(label) }));
    const grid = (...schema) => ({ type: "grid", name: "", flatten: true, schema });
    const section = (title, icon, schema) => ({
      type: "expandable",
      name: "",
      flatten: true,
      title: t(title),
      icon,
      schema,
    });

    return [
      select(
        "clock_theme",
        Object.keys(THEMES).map((value) => ({ value, label: t(`theme_${value}`) }))
      ),
      section("section_time", "mdi:clock-outline", [
        grid(bool("show_seconds"), bool("leading_zero")),
        select("time_format", [
          { value: "24", label: t("hours_24") },
          { value: "12", label: t("hours_12") },
        ]),
        text("time_zone"),
      ]),
      section("section_date", "mdi:calendar", [bool("show_date"), text("date_format")]),
      section("section_info", "mdi:information-outline", [
        field("entity", { multiple: true, reorder: true })("info_entities"),
        bool("info_names"),
        number("info_size", 25, 400, 5, "%"),
      ]),
      section("section_colors", "mdi:palette", [grid(...COLORS.map(color))]),
      section("section_fonts", "mdi:format-font", [
        select("digit_font", fonts, true),
        number("digit_size", 25, 125, 5, "%"),
        select("date_font", fonts, true),
        number("date_size", 25, 400, 5, "%"),
      ]),
      section("section_look", "mdi:tune", [
        bool("split_digits"),
        grid(bool("animation"), bool("background")),
        number("max_width", 100, 2000, 10, "px"),
      ]),
      section("section_night", "mdi:weather-night", [
        select(
          "night_mode",
          NIGHT_MODES.map((value) => ({
            value,
            label: t(value === "entity" ? "night_entity_mode" : `night_${value}`),
          }))
        ),
        ...(night === "schedule" ? [grid(time("night_start"), time("night_end"))] : []),
        ...(night === "entity" ? [field("entity")("night_entity")] : []),
        ...(night === "off"
          ? []
          : [number("night_brightness", 5, 100, 5, "%"), grid(...NIGHT_COLORS.map(color))]),
      ]),
      section("section_actions", "mdi:gesture-tap", [
        field("entity")("entity"),
        action("tap_action"),
        action("hold_action"),
        action("double_tap_action"),
      ]),
    ];
  }

  // Convertit n'importe quelle couleur CSS (nom, hex, variable du thème) en [r, g, b].
  _toRgb(color) {
    const probe = this.shadowRoot.querySelector("span");
    probe.style.color = "";
    probe.style.color = color;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = getComputedStyle(probe).color;
    ctx.fillRect(0, 0, 1, 1);
    return [...ctx.getImageData(0, 0, 1, 1).data.slice(0, 3)];
  }

  _render() {
    if (!this._form || !this._config || !this._lang) return;
    const config = Object.fromEntries(Object.entries(this._config).filter(([, v]) => isSet(v)));
    const data = { ...baseConfig(config.clock_theme), ...config };
    data.time_format = String(data.time_format);
    data.seconds_card_color ??= data.card_color;
    data.seconds_digit_color ??= data.digit_color;
    data.night_card_color ??= data.card_color;
    data.night_digit_color ??= data.digit_color;
    data.night_mode = nightMode(data.night_mode);
    data.info_entities = infoItems(data.info_entities).map((item) => item.entity);
    for (const key of ALL_COLORS) data[key] = this._toRgb(data[key]);
    this._data = data;

    // Les champs du mode nuit dépendent du déclencheur choisi.
    if (!this._schema || this._schemaNight !== data.night_mode) {
      this._schemaNight = data.night_mode;
      this._schema = this._buildSchema(data.night_mode);
    }
    this._form.hass = this._hass;
    this._form.schema = this._schema;
    this._form.data = data;

    const reset = this.shadowRoot.querySelector(".reset");
    const custom = ALL_COLORS.filter((key) => isSet(config[key]));
    reset.hidden = !custom.length;
    reset.replaceChildren(
      this._t("reset"),
      ...custom.map((key) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = `↺ ${this._t(key)}`;
        button.addEventListener("click", () => {
          const next = { ...this._config };
          delete next[key];
          this._save(next);
        });
        return button;
      })
    );
  }

  _valueChanged(value) {
    const next = { ...this._config };
    // Seuls les champs modifiés sont écrits, pour garder un YAML court.
    for (const key of Object.keys({ ...this._data, ...value })) {
      const after = value[key];
      if (JSON.stringify(after) === JSON.stringify(this._data[key])) continue;
      if (key === "info_entities") {
        // Conserve les réglages avancés (name, icon, attribute) écrits en YAML.
        const known = infoItems(this._config.info_entities);
        const items = (after || []).map((id) => {
          const item = known.find((other) => other.entity === id);
          return item && Object.keys(item).length > 1 ? item : id;
        });
        if (items.length) next[key] = items;
        else delete next[key];
        continue;
      }
      const isColor = ALL_COLORS.includes(key) && Array.isArray(after);
      if (!isSet(after) || (!isColor && after === DEFAULTS[key])) delete next[key];
      else next[key] = isColor ? toHex(after) : after;
    }
    this._save(next);
  }

  _save(config) {
    this._config = config;
    this._render();
    this.dispatchEvent(
      new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true })
    );
  }
}

class FlipClockCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._units = [];
    // Une police chargée après coup change les dimensions du texte.
    this._onFonts = () => {
      this._fitDate();
      if (!this._config?.digit_font) return;
      this._redraw();
    };
  }

  static getStubConfig() {
    return { show_seconds: true };
  }

  static getConfigElement() {
    return document.createElement("flip-clock-card-editor");
  }

  setConfig(config) {
    const theme = config.clock_theme || DEFAULTS.clock_theme;
    if (!Object.hasOwn(THEMES, theme)) {
      throw new Error(`clock_theme doit valoir ${Object.keys(THEMES).join(", ")}`);
    }
    const custom = Object.entries(config).filter(([, value]) => isSet(value));
    const merged = { ...baseConfig(theme), ...Object.fromEntries(custom) };
    merged.time_format = String(merged.time_format);
    if (!["12", "24"].includes(merged.time_format)) {
      throw new Error("time_format doit valoir 12 ou 24");
    }
    if (!(Number(merged.max_width) > 0)) {
      throw new Error("max_width doit être un nombre positif");
    }
    merged.info_entities = infoItems(merged.info_entities);
    if (merged.info_entities.some((item) => typeof item?.entity !== "string")) {
      throw new Error("info_entities doit être une liste d'entités");
    }
    merged.night_mode = nightMode(merged.night_mode);
    if (!NIGHT_MODES.includes(merged.night_mode)) {
      throw new Error(`night_mode doit valoir ${NIGHT_MODES.join(", ")}`);
    }
    for (const key of ["night_start", "night_end"]) {
      if (Number.isNaN(toMinutes(merged[key]))) {
        throw new Error(`${key} doit être une heure, par exemple "22:00"`);
      }
    }
    for (const key of ["date_size", "digit_size", "night_brightness", "info_size"]) {
      merged[key] = Number(merged[key] ?? DEFAULTS[key]);
      if (!(merged[key] > 0)) throw new Error(`${key} doit être un pourcentage positif`);
    }
    if (merged.time_zone) {
      try {
        new Intl.DateTimeFormat("en", { timeZone: merged.time_zone });
      } catch (e) {
        throw new Error(`Fuseau horaire inconnu : ${merged.time_zone}`);
      }
    }
    this._config = merged;
    this._formatter = null;
    this._build();
  }

  set hass(hass) {
    this._hass = hass;
    // Respecte le choix « fuseau du serveur » du profil utilisateur.
    const useServer = hass?.locale?.time_zone === "server";
    const zone = useServer ? hass.config?.time_zone : undefined;
    const language = hass?.locale?.language || hass?.language;
    if (zone !== this._serverZone || language !== this._language) {
      this._serverZone = zone;
      this._language = language;
      this._formatter = null;
      this._dateKey = null;
      this._tick();
    }
    this._updateInfo();
  }

  getCardSize() {
    return 3 + (this._config?.show_date ? 1 : 0) + (this._config?.info_entities.length ? 1 : 0);
  }

  getGridOptions() {
    return { columns: 12, min_columns: 3 };
  }

  connectedCallback() {
    document.fonts?.addEventListener("loadingdone", this._onFonts);
    this._resize = new ResizeObserver(() => this._fit());
    if (this._card) {
      this._resize.observe(this._card);
      this._fit();
    }
    this._tick();
  }

  disconnectedCallback() {
    clearTimeout(this._timer);
    clearTimeout(this._holdTimer);
    clearTimeout(this._tapTimer);
    this._tapTimer = null;
    document.fonts?.removeEventListener("loadingdone", this._onFonts);
    this._resize?.disconnect();
  }

  _build() {
    const c = this._config;
    const root = this.shadowRoot;
    root.innerHTML = `<style>${STYLE}</style><ha-card><div class="face">${
      c.show_date ? `<div class="date"><span></span></div>` : ""
    }<div class="clock" role="timer"></div>${
      c.info_entities.length ? `<div class="info"><div></div></div>` : ""
    }</div></ha-card>`;
    const card = (this._card = root.querySelector("ha-card"));
    card.classList.toggle("bare", !c.background);
    card.classList.toggle("clear", c.clock_theme === "transparent");


    this._bindActions(card);

    this._face = root.querySelector(".face");
    this._date = root.querySelector(".date span");
    // Sans valeur, la date garde la police du thème.
    if (this._date && c.date_font) this._date.style.fontFamily = c.date_font;
    this._dateKey = null;
    this._info = root.querySelector(".info > div");
    this._infoKey = null;
    this._clock = root.querySelector(".clock");
    // Sans valeur (ou si elle est invalide), les chiffres intégrés sont utilisés.
    this._metrics = null;
    this._provisional = false;
    this._customFont = !!c.digit_font && CSS.supports("font-family", c.digit_font);
    if (this._customFont) this._clock.style.fontFamily = c.digit_font;
    this._units = [];
    this._clock.classList.toggle("split", !!c.split_digits);
    this._groups = c.show_seconds ? 3 : 2;
    for (let i = 0; i < this._groups; i++) {
      if (i) this._clock.insertAdjacentHTML("beforeend", `<div class="sep"><i></i><i></i></div>`);
      const group = document.createElement("div");
      group.className = "group";
      this._clock.append(group);
      // position : chiffre affiché par le volet, ou null pour le nombre entier.
      for (const position of c.split_digits ? [0, 1] : [null]) {
        this._units.push({ ...this._createUnit(group), group: i, position });
      }
    }
    this._night = false;
    this._applyColors();
    this._updateInfo();
    if (this.isConnected) {
      this._resize.disconnect();
      this._resize.observe(card);
      this._fit();
      this._tick();
    }
  }

  _applyColors() {
    const c = this._config;
    const night = this._night;
    const nightCard = night ? c.night_card_color : undefined;
    const nightDigit = night ? c.night_digit_color : undefined;
    const set = (el, name, value) => el.style.setProperty(name, value || "");

    this._card.classList.toggle("night", night);
    set(this._card, "--fc-night", String(c.night_brightness / 100));
    set(this._card, "--fc-card", nightCard || c.card_color);
    set(this._card, "--fc-digit", nightDigit || c.digit_color);
    set(this._card, "--fc-sep", nightDigit || c.separator_color);
    set(this._card, "--fc-date", nightDigit || c.date_color);
    set(this._card, "--fc-info", nightDigit || c.info_color);
    set(this._card, "--fc-info-size", String(c.info_size / 100));
    // Sans valeur, les secondes gardent les couleurs des autres volets.
    for (const { el } of this._units.filter((unit) => unit.group === 2)) {
      set(el, "--fc-card", nightCard || c.seconds_card_color);
      set(el, "--fc-digit", nightDigit || c.seconds_digit_color);
    }
  }

  // Appelé à chaque changement d'état de Home Assistant : ne redessine que si nécessaire.
  _updateInfo() {
    const hass = this._hass;
    if (!this._info || !hass?.states) return;
    const items = this._config.info_entities;
    const key = [
      hass.formatEntityState,
      this._language,
      this._serverZone,
      ...items.map((item) => hass.states[item.entity]),
    ];
    if (this._infoKey && key.every((value, i) => value === this._infoKey[i])) return;
    this._infoKey = key;
    loadElement("ha-state-icon");

    items.forEach((item, i) => {
      const button = this._info.children[i] || this._info.appendChild(this._createInfo(item));
      const [icon, label] = button.children;
      const stateObj = hass.states[item.entity];
      button.classList.toggle("missing", !stateObj);
      icon.hidden = !stateObj;
      icon.hass = hass;
      icon.stateObj = stateObj;
      icon.icon = item.icon;
      const name = item.name || stateObj?.attributes.friendly_name || item.entity;
      const value = stateObj ? this._formatInfo(item, stateObj) : `${item.entity} ?`;
      label.textContent = (item.name || this._config.info_names) && stateObj ? `${name} ${value}` : value;
      button.title = name;
    });
  }

  _createInfo(item) {
    const button = document.createElement("button");
    button.type = "button";
    button.append(document.createElement("ha-state-icon"), document.createElement("span"));
    button.addEventListener("click", () =>
      this.dispatchEvent(
        new CustomEvent("hass-more-info", {
          detail: { entityId: item.entity },
          bubbles: true,
          composed: true,
        })
      )
    );
    // Toucher une information ne déclenche pas l'action de l'horloge.
    for (const type of ["click", "pointerdown", "pointerup", "keydown"]) {
      button.addEventListener(type, (ev) => ev.stopPropagation());
    }
    return button;
  }

  _formatInfo(item, stateObj) {
    const hass = this._hass;
    if (item.attribute) {
      return (
        hass.formatEntityAttributeValue?.(stateObj, item.attribute) ??
        String(stateObj.attributes[item.attribute] ?? "")
      );
    }
    // Date et heure proches (réveil, prochain bus…) : « jeu. 06:30 » suffit.
    const date = stateObj.attributes.device_class === "timestamp" ? new Date(stateObj.state) : null;
    if (date && Math.abs(date - Date.now()) < 6 * 86400000) {
      return new Intl.DateTimeFormat(this._language, {
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: this._config.time_format === "12",
        timeZone: this._timeZone,
      }).format(date);
    }
    return hass.formatEntityState?.(stateObj) ?? stateObj.state;
  }

  _isNight(time) {
    const c = this._config;
    if (c.night_mode === "schedule") {
      const now = Number(time.hour) * 60 + Number(time.minute);
      const start = toMinutes(c.night_start);
      const end = toMinutes(c.night_end);
      return start <= end ? now >= start && now < end : now >= start || now < end;
    }
    if (c.night_mode === "off") return false;
    const entity = c.night_mode === "sun" ? "sun.sun" : c.night_entity;
    return ["on", "below_horizon"].includes(this._hass?.states?.[entity]?.state);
  }

  _hasAction(gesture) {
    const action = this._config[`${gesture}_action`]?.action;
    return !!action && action !== "none";
  }

  // Home Assistant exécute lui-même l'action décrite dans l'événement hass-action.
  _fireAction(gesture) {
    if (!this._hasAction(gesture)) return;
    this.dispatchEvent(
      new CustomEvent("hass-action", {
        detail: { config: this._config, action: gesture },
        bubbles: true,
        composed: true,
      })
    );
  }

  _bindActions(card) {
    if (!["tap", "hold", "double_tap"].some((gesture) => this._hasAction(gesture))) return;
    card.classList.add("action");
    card.setAttribute("role", "button");
    card.tabIndex = 0;

    let held = false;
    let start = null;
    const cancel = () => {
      clearTimeout(this._holdTimer);
      start = null;
    };
    card.addEventListener("pointerdown", (ev) => {
      held = false;
      if (ev.button !== 0) return;
      start = { x: ev.clientX, y: ev.clientY };
      if (!this._hasAction("hold")) return;
      clearTimeout(this._holdTimer);
      this._holdTimer = setTimeout(() => {
        held = true;
        window.dispatchEvent(new CustomEvent("haptic", { detail: "medium" }));
      }, HOLD_MS);
    });
    card.addEventListener("pointermove", (ev) => {
      // Un défilement n'est pas un appui long.
      if (start && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) > 10) cancel();
    });
    card.addEventListener("pointerleave", cancel);
    card.addEventListener("pointercancel", cancel);
    card.addEventListener("pointerup", () => {
      if (start && held) this._fireAction("hold");
      cancel();
    });
    card.addEventListener("contextmenu", (ev) => {
      if (this._hasAction("hold")) ev.preventDefault();
    });
    card.addEventListener("click", () => {
      if (held) {
        held = false;
        return;
      }
      if (!this._hasAction("double_tap")) {
        this._fireAction("tap");
      } else if (this._tapTimer) {
        clearTimeout(this._tapTimer);
        this._tapTimer = null;
        this._fireAction("double_tap");
      } else {
        this._tapTimer = setTimeout(() => {
          this._tapTimer = null;
          this._fireAction("tap");
        }, DOUBLE_TAP_MS);
      }
    });
    card.addEventListener("keydown", (ev) => {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      ev.preventDefault();
      if (!ev.repeat) this._fireAction("tap");
    });
  }

  _createUnit(parent) {
    const el = document.createElement("div");
    el.className = "unit";
    el.innerHTML = `
      <div class="half top"></div><div class="half bottom"></div>
      <div class="half top flap"></div><div class="half bottom flap"></div>
      <div class="seam"></div><div class="hinge l"></div><div class="hinge r"></div>`;
    parent.append(el);
    const [top, bottom, flapTop, flapBottom] = el.querySelectorAll(".half");
    return { el, top, bottom, flapTop, flapBottom, value: null };
  }

  _fit() {
    const card = this._card;
    const style = getComputedStyle(card);
    const inner = card.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const n = this._groups;
    const group = this._config.split_digits ? 2 * SPLIT_WIDTH + SPLIT_GAP : 1;
    const width = Math.min(inner, Number(this._config.max_width));
    if (!(width > 0)) return;
    this._width = width;
    this._face.style.fontSize = `${width / (n * group + (n - 1) * 0.37)}px`;
    this._fitDate();
    if (this._provisional) this._redraw();
  }

  // Redessine les chiffres, sans animation, avec une nouvelle mesure de la police.
  _redraw() {
    this._metrics = null;
    this._provisional = false;
    this._units.forEach((unit) => (unit.value = null));
    this._tick();
  }

  // Réduit la date si elle est plus large que l'horloge.
  _fitDate() {
    if (!this._date || !this._width) return;
    const size = (0.24 * this._config.date_size) / 100;
    this._date.style.fontSize = `${size}em`;
    const ratio = this._width / this._date.offsetWidth;
    if (ratio < 1) this._date.style.fontSize = `${size * ratio * 0.99}em`;
  }

  _updateDate(time) {
    if (!this._date) return;
    const key = `${time.year}-${time.month}-${time.day}`;
    if (key === this._dateKey) return;
    this._dateKey = key;

    const now = new Date();
    const name = (type, style) =>
      new Intl.DateTimeFormat(this._language, {
        weekday: style,
        day: "numeric",
        month: style,
        calendar: "gregory",
        timeZone: this._timeZone,
      })
        .formatToParts(now)
        .find((p) => p.type === type).value;
    const tokens = {
      YYYY: () => time.year,
      YY: () => time.year.slice(-2),
      MMMM: () => name("month", "long"),
      MMM: () => name("month", "short"),
      MM: () => time.month,
      M: () => String(Number(time.month)),
      dddd: () => name("weekday", "long"),
      ddd: () => name("weekday", "short"),
      DD: () => time.day,
      D: () => String(Number(time.day)),
    };
    const text = (this._config.date_format || DEFAULTS.date_format).replace(
      DATE_TOKENS,
      (token, literal) => literal ?? tokens[token]()
    );
    this._date.textContent = text.charAt(0).toUpperCase() + text.slice(1);
    this._fitDate();
  }

  get _timeZone() {
    return this._config.time_zone || this._serverZone || undefined;
  }

  _tick() {
    clearTimeout(this._timer);
    if (!this._config || !this.isConnected) return;
    this._update();
    // Recalage sur le début de la seconde suivante : pas de dérive.
    this._timer = setTimeout(() => this._tick(), 1005 - (Date.now() % 1000));
  }

  _update() {
    const c = this._config;
    this._formatter ??= new Intl.DateTimeFormat("en-GB", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
      timeZone: this._timeZone,
    });
    const time = {};
    for (const p of this._formatter.formatToParts(new Date())) time[p.type] = p.value;

    this._updateDate(time);
    const night = this._isNight(time);
    if (night !== this._night) {
      this._night = night;
      this._applyColors();
    }

    let hour = Number(time.hour);
    if (c.time_format === "12") hour = hour % 12 || 12;
    const values = [
      c.leading_zero ? String(hour).padStart(2, "0") : String(hour),
      time.minute,
      time.second,
    ];
    for (const unit of this._units) {
      const value = values[unit.group];
      // Sans zéro devant l'heure, le premier volet reste vide.
      this._setUnit(unit, unit.position === null ? value : value.padStart(2, " ")[unit.position]);
    }
    const label = values.slice(0, 2).join(":");
    if (label !== this._label || !this._clock.hasAttribute("aria-label")) {
      this._label = label;
      this._clock.setAttribute("aria-label", label);
      if (this._card.hasAttribute("role")) this._card.setAttribute("aria-label", label);
    }
  }

  _setUnit(unit, value) {
    if (unit.value === value) return;
    const previous = unit.value;
    unit.value = value;
    clearTimeout(unit.timer);
    unit.el.classList.remove("flip");
    this._draw(unit.top, value);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (previous === null || !this._config.animation || reduced) {
      this._draw(unit.bottom, value);
      return;
    }
    this._draw(unit.bottom, previous);
    this._draw(unit.flapTop, previous);
    this._draw(unit.flapBottom, value);
    void unit.el.offsetWidth; // relance l'animation CSS
    unit.el.classList.add("flip");
    unit.timer = setTimeout(() => {
      this._draw(unit.bottom, value);
      unit.el.classList.remove("flip");
    }, FLIP_MS + 50);
  }

  _draw(half, value) {
    const svg = document.createElementNS(SVG_NS, "svg");
    const { split_digits: split, digit_size: size } = this._config;
    const boxWidth = split ? 266 * SPLIT_WIDTH : 266;
    const center = boxWidth / 2;
    svg.setAttribute("viewBox", `0 0 ${boxWidth} 266`);
    const metrics = this._customFont ? this._measureFont() : null;
    const { pitch, width, height } = metrics || { pitch: 100, width: 190, height: 190 };
    // Les chiffres restent toujours à l'intérieur du volet (marge de 15 de chaque côté).
    const textWidth = split ? width - pitch : width;
    const scale = Math.min(size / 100, (boxWidth - 30) / textWidth, 236 / height);
    const group = document.createElementNS(SVG_NS, "g");
    group.setAttribute("transform", `translate(${center} 133) scale(${scale}) translate(${-center} -133)`);
    svg.append(group);
    [...value.trim()].forEach((digit, i, digits) => {
      const x = center + (i - (digits.length - 1) / 2) * pitch;
      let shape;
      if (metrics) {
        shape = document.createElementNS(SVG_NS, "text");
        shape.textContent = digit;
        shape.setAttribute("x", x);
        shape.setAttribute("y", metrics.baseline);
        shape.setAttribute("font-size", metrics.size);
      } else {
        shape = document.createElementNS(SVG_NS, "path");
        shape.setAttribute("d", DIGITS[digit]);
        shape.setAttribute("transform", `translate(${x} 135)`);
      }
      group.append(shape);
    });
    half.replaceChildren(svg);
  }

  // Taille maximale à laquelle deux chiffres tiennent, centrés, dans un volet.
  _measureFont() {
    if (this._metrics) return this._metrics;
    const ctx = document.createElement("canvas").getContext("2d");
    // Home Assistant peut créer la carte avant de l'afficher : la police calculée est alors
    // vide. La mesure est provisoire et sera refaite par _fit() à l'affichage.
    const family = getComputedStyle(this._clock).fontFamily;
    ctx.font = `700 100px ${family || this._config.digit_font}`;
    // Une police que le canvas ne comprend pas, comme var(--x), laisse la taille par défaut.
    if (!ctx.font.includes("100px")) ctx.font = "700 100px sans-serif";
    let ascent = 0;
    let descent = 0;
    let advance = 0;
    for (const digit of "0123456789") {
      const m = ctx.measureText(digit);
      ascent = Math.max(ascent, m.actualBoundingBoxAscent);
      descent = Math.max(descent, m.actualBoundingBoxDescent);
      advance = Math.max(advance, m.width);
    }
    const scale = Math.min(190 / (ascent + descent), 113 / advance);
    const pitch = Math.min(113, Math.max(advance * scale, 100));
    const metrics = {
      size: 100 * scale,
      baseline: 133 + ((ascent - descent) / 2) * scale,
      pitch,
      width: pitch + advance * scale,
      height: (ascent + descent) * scale,
    };
    if (family) this._metrics = metrics;
    else this._provisional = true;
    return metrics;
  }
}

if (!customElements.get("flip-clock-card")) {
  customElements.define("flip-clock-card", FlipClockCard);
  customElements.define("flip-clock-card-editor", FlipClockCardEditor);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "flip-clock-card",
    name: "Flip Clock Card",
    description: "Horloge à volets rétro avec animation",
    preview: true,
  });
  console.info(`%c FLIP-CLOCK-CARD %c ${VERSION} `, "background:#2b2b2b;color:#fff", "");
}
