/* ============================================================
   STYLE PAGES, private per-style send-links
   ------------------------------------------------------------
   Each entry below becomes its own unlisted page you send to a
   brand, e.g.  michaeladenuga.netlify.app/for/ugc
   (or the plain form  /for.html?s=ugc ).

   These pages are NOT in your main nav and NOT in Google.

   TO ADD A STYLE: copy a block, give it a new key (the URL slug),
   a headline, and the list of videos.
   TO ADD A VIDEO to a style: first add it to the normal arrays in
   script.js (FEATURED / MORE_WORK / ANIMATION / TESTIMONIALS), then
   put its slug in that style's `items` below.

   A video's slug = its filename without extension, lowercased, with
   every run of non-letter/digit turned into "-" (YouTube items use
   "yt-" + the video id). Same slug used by the Share deep links.
   The order you list them is the order they appear on the page.
------------------------------------------------------------ */
const STYLES = {
  "ugc": {
    title: "UGC-style content",
    eyebrow: "UGC & creator-style content",
    h1: "UGC that sells without feeling like an ad.",
    sub: "Authentic, creator-style videos built to stop the scroll and convert, the kind of content that performs in both paid and organic.",
    items: [
      "lumin-root-revive-40s-9x16-michael-adenuga",
      "lumin-skincare-ugc-ad-9x16-michael-adenuga",
      "promofy-seven-mode-face-massager-1080x1920-michael-adenuga",
      "fraud-watch-360",
      "coconu-talking-head",
      "don-t-just-pay-and-leave",
      "make-gains",
      "first-cleaning-in-3-days",
    ],
  },

  "talking-head": {
    title: "Talking-head content",
    eyebrow: "Talking-head editing",
    h1: "Talking-head edits that keep people watching.",
    sub: "Clean, punchy edits for founders and creators on camera, retention-first pacing with captions and b-roll.",
    items: [
      "creg-acton",
      "coconu-talking-head",
      "personal-brand",
      "fraud-watch-360",
    ],
  },

  "explainer": {
    title: "Educational & explainer content",
    eyebrow: "Educational & explainer",
    h1: "Complex ideas, made easy to watch.",
    sub: "Educational and explainer edits that turn expertise into content people actually finish.",
    items: [
      "dog-dental-care",
      "robs-401k-business",
      "airbnb-blueprint-16x9-2k",
      "ethical-creators-16x9-2k",
      "people-buy-to-save-time-9x16",
      "seizure-prevention",
      "realtor-tip",
    ],
  },

  /* HELD BACK until there's more footage. Uncomment to put this page live again.
  "tutorials": {
    title: "Tutorials & how-to",
    eyebrow: "Tutorials & how-to",
    h1: "Step-by-step content people can actually follow.",
    sub: "How-to and tutorial edits that make each step clear and keep viewers to the final result.",
    items: [
      "gut-health-4-ways",
      "let-s-do-this-braid-out",
      "realtor-tip",
    ],
  },
  */

  "storytelling": {
    title: "Storytelling content",
    eyebrow: "Storytelling edits",
    h1: "Edits that hook, build, and pay off.",
    sub: "Narrative-driven edits that hold attention from the first frame to the last.",
    items: [
      "unchained",
      "life-is-a-video-game-16x9-2k",
      "life-is-a-video-game-9x16",
    ],
  },

  "product-ads": {
    title: "Product ads",
    eyebrow: "Product & brand ads",
    h1: "Ads edited to hold attention all the way to the CTA.",
    sub: "Product and brand promos built to sell, tight pacing, a clear offer, and a reason to buy.",
    items: [
      "lumin-root-revive-40s-9x16-michael-adenuga",
      "lumin-skincare-ugc-ad-9x16-michael-adenuga",
      "promofy-seven-mode-face-massager-1080x1920-michael-adenuga",
      "yt-9ao9ntwhqf8",
      "yt-btwvn0d1a3o",
      "yt-sfqe0msv3os",
      "yt-es2k6upvlei",
      "yt-fd-5iefqshe",
      "ready-force",
      "delta-house",
    ],
  },

  /* HELD BACK until there's more footage. Uncomment to put this page live again.
  "testimonial": {
    title: "Testimonial content",
    eyebrow: "Testimonial editing",
    h1: "Testimonials that feel real and build trust.",
    sub: "Client and customer testimonial edits cut for credibility and warmth.",
    items: [
      "adetutu-michael-adenuga-testimonial",
    ],
  },
  */

  "2d-animation": {
    title: "2D animation",
    eyebrow: "2D animation",
    h1: "Original 2D animation, start to finish.",
    sub: "Character-driven 2D animation, concept, animation, kinetic captions, and sound, all by me.",
    items: [
      "ep03-na-blessing-be-that-final-16x9-1920x1080",
      "ep03-na-blessing-be-that-final-9x16-1080x1920",
    ],
  },
};

if (typeof window !== "undefined") window.STYLES = STYLES;
