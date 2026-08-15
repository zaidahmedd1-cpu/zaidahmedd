/* ============================================================
   PROJECTS DATA
   ------------------------------------------------------------
   Single source of truth for the Work section. To add a new
   project, add an object to PROJECTS below — no HTML/CSS edits
   needed for a standard single-film project.

   Fields:
   name        — project/campaign title (required)
   subtitle    — optional line under the title
   category    — one of: automotive, fashion, tech, product, cgvfx, music
   tags        — optional array of secondary filter tags, e.g. ['cgvfx']
   curated     — true = shown before "View All" is clicked
   videos      — array of { title, role, year, url }
                 url: a YouTube link (plays in-site) — OR —
                 omit url and set pending:true if only a Vimeo
                 link exists (no local file yet — see README)
   ============================================================ */

const PROJECTS = [

  /* ---------------- FASHION & LIFESTYLE ---------------- */
  { name:"Blackberrys AW26", subtitle:"Explore Blackberrys New AW26 Collection",
    category:"fashion", curated:true, featured:true,
    videos:[{ role:"Second Unit Director", url:"https://youtu.be/Gg3AFNGNVnQ" }] },

  { name:"Ajio All Star Sale", category:"fashion", curated:true,
    videos:[{ role:"Associate Director", url:"https://youtu.be/L52jAtcZv3g" }] },

  { name:"Windus Air Coolers", subtitle:"Winter in Summer TVC",
    category:"fashion", curated:true,
    videos:[{ role:"DA", url:"https://youtu.be/KnghfFemHT4" }] },

  { name:"Bajaj Allianz TVC", category:"fashion", curated:true,
    videos:[{ role:"DA", url:"https://vimeo.com/305931412" }] },

  { name:"Van Heusen", subtitle:"7 in 1 Suit", category:"fashion",
    videos:[{ role:"DA", url:"https://vimeo.com/381534703" }] },

  { name:"EffortlessYou", subtitle:"Says Anushka Sharma Softline TVC", category:"fashion",
    videos:[{ role:"DA", url:"https://vimeo.com/309592116" }] },

  /* ---------------- AUTOMOTIVE ---------------- */
  { name:"Teq got a Pulse. BE 6 SPORTEQ.", category:"automotive", curated:true, featured:true,
    videos:[{ title:"Teq got a Pulse. BE 6 SPORTEQ.", role:"DA", url:"https://youtu.be/Vw5PWG0q5RI?si=X2CIINLcTajCH87B" }] },

  { name:"Pulse goes rogue. BE 6 SPORTEQ.", category:"automotive", curated:true, featured:true,
    videos:[{ title:"Pulse goes rogue. BE 6 SPORTEQ.", role:"DA", url:"https://youtu.be/7FQZ9KU0Hog?si=NEVNDj71MvTCaaPE" }] },

  { name:"TEQ gone personal. BE 6 SPORTEQ.", category:"automotive", curated:true, featured:true,
    videos:[{ title:"TEQ gone personal. BE 6 SPORTEQ.", role:"DA", url:"https://www.youtube.com/watch?v=Kne9fiwdxpk" }] },

  { name:"Performance Unleashed. BE 6 SPORTEQ.", category:"automotive", curated:true, featured:true,
    videos:[{ title:"Performance Unleashed. BE 6 SPORTEQ.", role:"DA", url:"https://www.youtube.com/watch?v=eAdjl7wnXSU" }] },

  /* ---------------- CG / VFX ---------------- */
  { name:"Mansion House", category:"cgvfx", curated:true,
    videos:[
      { role:"Associate Director", url:"https://youtu.be/2dxVmqo_D2Y" },
      { role:"Associate Director", url:"https://youtu.be/lTGc64-OROk" },
      { role:"Associate Director", url:"https://youtu.be/CA0hssYQgrU" },
      { role:"Associate Director", url:"https://youtu.be/o-yDi2K5Z3g" }
    ] },

  /* ---------------- TECH ---------------- */
  { name:"Vivo", category:"tech", curated:true, featured:true,
    videos:[{ role:"Associate Director", url:"https://youtu.be/-r3S84DAftI" }] },

  { name:"Oppo Reno3", subtitle:"The Making of an Expert ft. Vicky Kaushal", category:"tech", curated:true,
    videos:[{ role:"DA", url:"https://youtu.be/8RBGTGzqNHw" }] },

  { name:"Oppo Reno3 Pro", category:"tech", curated:true,
    videos:[{ role:"DA", url:"https://vimeo.com/398468802" }] },

  { name:"Motorola", category:"tech",
    videos:[{ role:"DA", url:"https://vimeo.com/672685757" }] },

  { name:"iQOO Z9", category:"tech",
    videos:[{ role:"DA", url:"https://www.youtube.com/watch?v=kqeCd8-Y7jE" }] },

  /* ---------------- PRODUCT ---------------- */
  { name:"RummyCulture — Abhinav Bindra", category:"product", curated:true,
    videos:[{ role:"DA", tags:["cgvfx"], url:"https://www.youtube.com/watch?v=S_6qezexzHQ" }] },

  { name:"RummyCulture", category:"product", curated:true,
    videos:[{ role:"DA", tags:["cgvfx"], url:"https://www.youtube.com/watch?v=kZsqJ7v1pTY" }] },

  { name:"Nirma Advance", subtitle:"Feat. Hrithik Roshan", category:"product", curated:true,
    videos:[{ role:"DA", url:"https://vimeo.com/305932910" }] },

  { name:"Officer's Choice Blue Snacks", subtitle:"#SettingNahiKi with Dhoni", category:"product",
    videos:[{ role:"DA", tags:["cgvfx"], url:"https://vimeo.com/305932654" }] },

  { name:"Whirlpool 3D Cool Inverter AC", category:"product",
    videos:[{ role:"DA", url:"https://vimeo.com/309592824" }] },

  { name:"Medimix Ayurveda", category:"product",
    videos:[{ role:"DA", url:"https://vimeo.com/354627976" }] },

  { name:"Kajaria Tiles", category:"product",
    videos:[{ role:"DA", tags:["cgvfx"], url:"https://vimeo.com/354628470" }] },

  { name:"Paragon", category:"product",
    videos:[{ role:"DA", url:"https://vimeo.com/381523565" }] },

  { name:"Spotify", category:"product",
    videos:[{ url:"https://vimeo.com/381527824" }] },

  { name:"Durex", category:"product",
    videos:[{ role:"DA", url:"https://vimeo.com/672681567" }] },

  { name:"Durex Elevate", category:"product",
    videos:[{ role:"DA", tags:["cgvfx"], url:"https://www.youtube.com/watch?v=HQs4zNNc1QA" }] },

  { name:"Kissht", category:"product",
    videos:[{ role:"DA", url:"https://www.youtube.com/watch?v=PvGcRb2_DjI" }] },

  { name:"Amul", category:"product",
    videos:[{ role:"DA", url:"https://www.youtube.com/watch?v=2ca5l73RixA" }] },

  { name:"DP World", category:"product",
    videos:[{ role:"DA", url:"https://www.youtube.com/watch?v=pds0OtObl4E" }] },

  { name:"Netflix", category:"product",
    videos:[{ role:"DA", tags:["cgvfx"], url:"https://www.youtube.com/watch?v=aeWaVSU4P4I" }] },

  /* ---------------- MUSIC & CULTURE ---------------- */
  { name:"Mahindra — Music Video", category:"music", curated:true,
    videos:[{ role:"DA", url:"https://vimeo.com/858350628" }] },

  { name:"Rupa — Jon & Ranbir Kapoor", subtitle:"\u201CLage Aaye Haaye!!!\u201D", category:"music", curated:true,
    videos:[{ role:"DA", tags:["product"], url:"https://youtu.be/Dm4Eli9QsVU" }] },

];

/* ============================================================
   TREATMENTS / PITCH DECKS
   External Canva links — open in a new tab, never embedded.
   Project association unknown, per instruction shown as
   Treatment 01–08 until real names are provided.
   ============================================================ */
const TREATMENTS = [
  { label:"Treatment 01", url:"https://www.canva.com/design/DAGsxiX3gAM/YyS67Atlb1kVUfk8ABey8w/view" },
  { label:"Treatment 02", url:"https://canva.link/da274ynl1px74jx" },
  { label:"Treatment 03", url:"https://canva.link/6adtuksbzjgb2b7" },
  { label:"Treatment 04", url:"https://www.canva.com/design/DAG5iHA_6YI/Q2G31JLubcN7973UvstYZA/watch" },
  { label:"Treatment 05", url:"https://canva.link/gn5go4m4s0ek6dn" },
  { label:"Treatment 06", url:"https://canva.link/32tn8r622263ah0" },
  { label:"Treatment 07", url:"https://canva.link/tpfbev0oi17gvar" },
  { label:"Treatment 08", url:"https://canva.link/cqwm2dj71wxmnyv" },
];
