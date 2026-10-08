/* ------------------------------------------------------------------
 * SITE CONFIG — edit this file to go live.
 *
 * Set `url` to the live domain before sharing the link; everything else
 * here is already filled in.
 * ------------------------------------------------------------------ */

export const site = {
  /** Brand */
  brand: "Dubai Rapid Properties",
  brandShort: "D|R|P",
  brandLocation: "Palm Jumeirah · Dubai",

  /** Listing agent */
  agent: {
    name: "Tara Topic",
    title: "Managing Director",
    /** Shown under the title in the enquiry block */
    company: "Dubai Rapid Properties",

    // Phone, in international format
    phone: "+971 50 772 0378",
    // WhatsApp number, digits only, no + or spaces
    whatsapp: "971507720378",
    // Email address
    email: "tara@dubairapidproperties.com",
  },

  /* ----------------------------------------------------------------
   * MAP
   *
   * Frond-level coordinates for the Google Maps embed — deliberately the
   * frond, not the villa plot, so the section never discloses the exact
   * address. Adjust these to move or re-frame the map; nothing else needs
   * touching.
   *
   * `type` is Google's map-type code: k = satellite, h = hybrid (satellite
   * plus place labels), m = road.
   *
   * Zoom is Google's scale. At 12 the desktop frame covers roughly 37km by
   * 17km, so the whole Palm Jebel Ali outline sits comfortably in view;
   * raise to 14-15 to close in on the frond itself.
   * -------------------------------------------------------------------- */
  map: {
    lat: 25.0022464,
    lng: 55.0002638,
    zoom: 12,
    type: "k",
  },

  /** Subject line used by the email links */
  emailSubject: "Enquiry: Wave Crest Beach Villa, Palm Jebel Ali Frond A",

  /* ----------------------------------------------------------------
   * ENQUIRY FORM
   *
   * The site is a static export, so there is no server to receive the
   * form. Point this at a hosted form endpoint (Formspree, Web3Forms or
   * similar) and the form posts straight to it.
   *
   *   Formspree   https://formspree.io/f/xxxxxxxx   (accessKey not needed)
   *   Web3Forms   https://api.web3forms.com/submit  (set accessKey too)
   *
   * Set it here, or at build time without editing this file:
   *   NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxxxxx npm run build
   *
   * Until an endpoint is set, the form falls back to opening WhatsApp with
   * the enquiry prefilled, so it is never a dead end on the live site.
   * -------------------------------------------------------------------- */
  form: {
    endpoint:
      process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "https://api.web3forms.com/submit",
    accessKey:
      process.env.NEXT_PUBLIC_FORM_ACCESS_KEY ??
      "4a9e8c30-223b-458c-bee9-c3d4d6791fb2",
  },

  /** Prefilled WhatsApp message */
  whatsappMessage:
    "Hi Tara, I'm interested in the Wave Crest beach villa on Palm Jebel Ali Frond A.",

  /**
   * Canonical URL — where the exported site actually lives, including the
   * subfolder. Used for OG tags, the canonical link and JSON-LD, so it must
   * match the deployment or social previews point at nothing. No trailing
   * slash; if the folder moves, update NEXT_PUBLIC_BASE_PATH too.
   */
  url: "https://dubairapidproperties.com/palm-jebelali-villa",
} as const;

/** true once a placeholder has been swapped for a real value */
export const isConfigured = (value: string) =>
  Boolean(value) && !value.trim().startsWith("[");

/**
 * WhatsApp deep link with a prefilled message. Defaults to the general
 * enquiry message; sections with their own ask (the payment plan, say) pass
 * their own so the chat opens on the right subject.
 */
export const whatsappHref = (message: string = site.whatsappMessage) => {
  const number = site.agent.whatsapp.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return isConfigured(site.agent.whatsapp)
    ? `https://wa.me/${number}?text=${text}`
    : `https://wa.me/?text=${text}`;
};

/**
 * Keyless Google Maps embed. The classic maps.google.com/maps?…&output=embed
 * form needs no API key, which matters here: the site is a static export
 * with no server and no build-time secrets.
 */
export const mapEmbedHref = () =>
  `https://maps.google.com/maps?q=${site.map.lat},${site.map.lng}` +
  `&t=${site.map.type}&z=${site.map.zoom}&output=embed`;

/** Google's documented share URL — opens the same point in the full app. */
export const mapLinkHref = () =>
  `https://www.google.com/maps/search/?api=1&query=${site.map.lat},${site.map.lng}`;

export const telHref = () =>
  isConfigured(site.agent.phone)
    ? `tel:${site.agent.phone.replace(/[^\d+]/g, "")}`
    : undefined;

export const mailHref = () =>
  isConfigured(site.agent.email)
    ? `mailto:${site.agent.email}?subject=${encodeURIComponent(site.emailSubject)}`
    : undefined;
