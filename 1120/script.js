// 공통 동작: 메뉴·언어 → 작품 목록과 팝업 → 홈 3D 순서로 읽습니다.
const projects = [
  {
    "slug": "mn-motorcycle-helmet-company",
    "title": "MN",
    "categories": [
      "Branding",
      "Packaging"
    ],
    "image": "./assets/cover_9f63b925ac.webp",
    "description": "For MN, a new Italian motorcycle helmet brand, we designed an ecosystem that includes the logo, visual identity, and packaging design.",
    "gallery": [
      "./assets/cover_9f63b925ac.webp",
      "./assets/targa_1b0ba61770.webp",
      "./assets/biglietti_e833722bb2.webp",
      "./assets/mn_21644460d6.webp"
    ],
    "number": "01"
  },
  {
    "slug": "amts-card",
    "title": "AMTS Card",
    "categories": [
      "Branding"
    ],
    "image": "./assets/coveramts_0ed2147794.webp",
    "description": "Design project for AMTS Catania subscription cards: a clear, accessible, and coherent visual system developed by K95 for different user categories",
    "gallery": [
      "./assets/coveramts_0ed2147794.webp",
      "./assets/tessere_beb9013ece.webp",
      "./assets/AMTS_2_bc3d635bf2.webp",
      "./assets/AMTS_7_d4cd3a217f.webp"
    ],
    "number": "02"
  },
  {
    "slug": "tap-2",
    "title": "Tap2 ",
    "categories": [
      "Branding"
    ],
    "image": "./assets/Frame_47_b43c8446df.webp",
    "description": "Visual identity for TAP2, an AI-first ERP for the restaurant industry: an essential and flexible brand that brings together payments and business data",
    "gallery": [
      "./assets/Frame_47_b43c8446df.webp",
      "./assets/branding_5553da29c9.webp",
      "./assets/construction_symbol_5e3938c86f.webp",
      "./assets/construction_symbol_b_89b921560a.webp"
    ],
    "number": "03"
  },
  {
    "slug": "acaf-riti-della-settimana-santa",
    "title": "ACAF / Riti della Settimana Santa",
    "categories": [
      "Editorial"
    ],
    "image": "./assets/Frame_55_d1b9c06478.webp",
    "description": "Visual identity for the exhibition Rites of Holy Week in Sicily: poster, catalogue, and typographic concept between sacred art and contemporary design.",
    "gallery": [
      "./assets/Frame_55_d1b9c06478.webp",
      "./assets/1049_c66b711771.webp",
      "./assets/Frame_60_3dacc9bb5b.webp",
      "./assets/Frame_61_ec4799d7ad.webp"
    ],
    "number": "04"
  },
  {
    "slug": "cosmo",
    "title": "Cosmo",
    "categories": [
      "Branding"
    ],
    "image": "./assets/Frame_54_result_cb2c59b7b4.webp",
    "description": "Visual identity for COSMO Cosenza Micro Mondi, a place branding project that presents Cosenza as a microcosm of districts, stories, and communities.",
    "gallery": [
      "./assets/Frame_54_result_cb2c59b7b4.webp",
      "./assets/1048_ba7288cc70.webp",
      "./assets/1042_930b15766a.webp",
      "./assets/scritta_3159c0e791.webp"
    ],
    "number": "05"
  },
  {
    "slug": "malattie-infettive",
    "title": "Incontri sulla prevenzione delle malattie infettive",
    "categories": [
      "Editorial"
    ],
    "image": "./assets/Frame_67_cf6bf1ed7b.webp",
    "description": "Visual identity for the Infectious Disease Prevention Meetings: posters, roll-ups, and brochures",
    "gallery": [
      "./assets/Frame_67_cf6bf1ed7b.webp",
      "./assets/Frame_70_024a8e0c56.webp",
      "./assets/Frame_68_173082785f.webp",
      "./assets/Etinvest_identity_14_5617ee9010.webp"
    ],
    "number": "06"
  },
  {
    "slug": "etinvest",
    "title": "Etinvest",
    "categories": [
      "Branding"
    ],
    "image": "./assets/Frame_62_fd64a2478f.webp",
    "description": "Visual identity designed for Etinvest, a brand operating in real estate investment, asset management, and short-term rentals, with a solid and lasting system.",
    "gallery": [
      "./assets/Frame_62_fd64a2478f.webp",
      "./assets/1050_60e05dd026.webp",
      "./assets/1051_6ce5460ae2.webp",
      "./assets/Frame_63_fe8e63b1d9.webp"
    ],
    "number": "07"
  },
  {
    "slug": "wratislavia-cantans",
    "title": "Wratislavia Cantans",
    "categories": [
      "Branding"
    ],
    "image": "./assets/Frame_71_result_40d0807ab3.webp",
    "description": "Visual identity for Wratislavia Cantans 2021: a graphic system inspired by sound waves and borders, designed to express music, hope, and openness",
    "gallery": [
      "./assets/Frame_71_result_40d0807ab3.webp",
      "./assets/artwork_5efb2f6dd4.webp",
      "./assets/poster_a3a9bdc448.webp",
      "./assets/poster_stradale_6d8e4fc8fa.webp"
    ],
    "number": "08"
  },
  {
    "slug": "stelvio-grotesk",
    "title": "Stelvio Grotesk",
    "categories": [
      "Web Design"
    ],
    "image": "./assets/cover_d4ed900b57.jpg",
    "description": "Stelvio Grotesk is a contemporary sans serif font that combines Swiss rigor with Italian sensibility, ideal for editorial design and visual communication.",
    "gallery": [
      "./assets/cover_d4ed900b57.jpg",
      "./assets/artwork_1fbce97f31.webp",
      "./assets/Frame_41_1_34de393340.webp",
      "./assets/Frame_41_5ac46513fa.webp"
    ],
    "number": "09"
  },
  {
    "slug": "ortigia-design",
    "title": "Ortigia Design",
    "categories": [
      "Branding",
      "Editorial"
    ],
    "image": "./assets/OD_result_e11bf9e2e6.webp",
    "description": "Visual identity for Ortigia Design 2021, an international festival in Syracuse: a geometric, place-based brand shaped by optical art, color, and design culture",
    "gallery": [
      "./assets/OD_result_e11bf9e2e6.webp",
      "./assets/poster_stradale_995c2ab5f9.webp",
      "./assets/poster_6726025bab.webp",
      "./assets/poster_3_23fdf5735c.webp"
    ],
    "number": "10"
  },
  {
    "slug": "massoneria-e-fascismo",
    "title": "Massoneria and Fascismo",
    "categories": [
      "Branding"
    ],
    "image": "./assets/cover_6cc5e46bed.jpg",
    "description": "Visual identity for the presentation of Fulvio Conti’s book: poster and graphic materials shaped by typographic rigor and historical memory",
    "gallery": [
      "./assets/cover_6cc5e46bed.jpg",
      "./assets/artwork_9d8e81d506.jpg",
      "./assets/poster1_7b049502fe.jpg",
      "./assets/poster2_e1334623b4.jpg"
    ],
    "number": "11"
  },
  {
    "slug": "herbert-typeface",
    "title": "Herbert Typeface",
    "categories": [
      "Type Design"
    ],
    "image": "./assets/cover_result_844388a4d0.webp",
    "description": "Herbert è un font progettato da Danilo De Marco: un carattere tipografico elegante, ad alto contrasto, pensato per titoli, poster e identità visive.",
    "gallery": [
      "./assets/cover_result_844388a4d0.webp",
      "./assets/font_brochure_f7aba53913.webp",
      "./assets/AMTS_28_result_5d358d940d.webp",
      "./assets/AMTS_29_result_8dc48487f8.webp"
    ],
    "number": "12"
  },
  {
    "slug": "marocco",
    "title": "Salvo Canuti | Marocco",
    "categories": [
      "Editorial"
    ],
    "image": "./assets/Marocco_18112fcea6.webp",
    "description": "Visual identity for the exhibition and photo book Morocco by Salvo Canuti: posters, banners, and editorial graphics built around an evocative photograph",
    "gallery": [
      "./assets/Marocco_18112fcea6.webp",
      "./assets/artwork_74d1777c76.webp",
      "./assets/poster_677e56cb0a.webp",
      "./assets/poster_2_6de50feedc.webp"
    ],
    "number": "13"
  },
  {
    "slug": "compagnia-nino-martoglio",
    "title": "Compagnia Nino Martoglio",
    "categories": [
      "Branding",
      "Editorial"
    ],
    "image": "./assets/cover_2951a37252.webp",
    "description": "Visual identity project for Compagnia Teatrale Nino Martoglio: logo restyling and communication design for the 2017–2018 and 2018–2019 theatre seasons",
    "gallery": [
      "./assets/cover_2951a37252.webp",
      "./assets/poster_93894b77f6.webp",
      "./assets/poster_4_322560d964.webp",
      "./assets/artwork_db2eedccba.webp"
    ],
    "number": "14"
  },
  {
    "slug": "casa-comfort-arreda",
    "title": "Casa Comfort Arreda",
    "categories": [
      "Web Design"
    ],
    "image": "./assets/cover_result_9dbc845c2b.webp",
    "description": "A custom showcase website for Casa Comfort Arreda, designed to present products, brands and services through a fluid and contemporary browsing experience",
    "gallery": [
      "./assets/cover_result_9dbc845c2b.webp",
      "./assets/3_result_4c7ffa19a9.webp",
      "./assets/5a_result_0b29592c8a.webp",
      "./assets/5b_result_676df64c7a.webp"
    ],
    "number": "15"
  },
  {
    "slug": "light-in-the-darkness",
    "title": "Light in the Darkness",
    "categories": [
      "Web Design"
    ],
    "image": "./assets/cover_f3fc78436b.webp",
    "description": "Light in the Darkness is a digital design case study that brings together AI, code, horror cinema, UI/UX, and visual experimentation.",
    "gallery": [
      "./assets/cover_f3fc78436b.webp",
      "./assets/Light_in_the_Darkness_UI_11_b97a405a47.webp",
      "./assets/4_d041c75c26.webp",
      "./assets/5_B_57083a45e1.webp"
    ],
    "number": "16"
  },
  {
    "slug": "bohemian-rhapsody",
    "title": "Bohemian Rhapsody",
    "categories": [
      "Branding"
    ],
    "image": "./assets/cover_result_a4dd376436.webp",
    "description": "Visual identity for Bohemian Rhapsody: a theatre branding project that translates a dystopian future into a visual system balancing oppression and rebirth.",
    "gallery": [
      "./assets/cover_result_a4dd376436.webp",
      "./assets/artwork_result_10981f016d.webp",
      "./assets/AMTS_27_result_4e840dd778.webp",
      "./assets/artwork_1_result_81eb1b6c35.webp"
    ],
    "number": "17"
  },
  {
    "slug": "july-01-typeface",
    "title": "July 01 | Typeface",
    "categories": [
      "Type Design"
    ],
    "image": "./assets/cover_result_c45847d45a.webp",
    "description": "July 01 is a vintage yet contemporary display font, designed for headlines, artwork, magazines and high-impact typographic compositions.",
    "gallery": [
      "./assets/cover_result_c45847d45a.webp",
      "./assets/artwork_result_fdda8068fb.webp",
      "./assets/AMTS_30_result_1e4fa46ea8.webp",
      "./assets/AMTS_31_result_353912b151.webp"
    ],
    "number": "18"
  },
  {
    "slug": "al-rappresentanze",
    "title": "AL Rappresentanze",
    "categories": [
      "Branding",
      "Packaging"
    ],
    "image": "./assets/cover_feff9a3847.webp",
    "description": "Rebranding for AL Rappresentanze: a new visual system including logo, brand identity and packaging design for an Italian auto and motorcycle brand.",
    "gallery": [
      "./assets/cover_feff9a3847.webp",
      "./assets/artwork_1123f5ea95.webp",
      "./assets/poster_3_da19d2ca1c.webp",
      "./assets/poster_4836a26dfe.webp"
    ],
    "number": "19"
  },
  {
    "slug": "agenzia-progetta-fantoni",
    "title": "Agenzia Progetta / Fantoni",
    "categories": [
      "Web Design"
    ],
    "image": "./assets/fantoni_result_c327b5af5b.webp",
    "description": "Website designed for Agenzia Progetta, a Fantoni dealer. An immersive digital experience for the sale of office furniture.",
    "gallery": [
      "./assets/fantoni_result_c327b5af5b.webp",
      "./assets/3_result_2b34a44599.webp",
      "./assets/5a_result_fc8d00a3c7.webp",
      "./assets/5b_result_e846a775a8.webp"
    ],
    "number": "20"
  }
];
const logo="./assets/Logo_286f9ecac6.svg";
const categories=["All","Branding","Packaging","Editorial","Web Design","Type Design"];
const services=[
  ["Branding","For us, branding is not about designing a logo: it is about building a system. Logo design is only the beginning of a wider process in which we study positioning, audience, tone of voice and competitive landscape. From there, we develop a coherent and scalable visual identity."],
  ["Packaging","Packaging is where a brand becomes tangible: something you can touch, keep and choose. We design packaging that works both on the shelf and online, with obsessive attention to hierarchy, materials, finishes and typographic detail."],
  ["Event Design","We design identities for events of every kind, creating a visual language that can live across posters, social media, badges, signage and spatial installations."],
  ["UI / UX Design","We love digital, and we design websites and application interfaces by always starting from the user experience. We analyse goals, audiences and flows, then build architectures and UIs that simplify use and make the brand recognisable on screen too."],
  ["Editorial Design","We specialise in editorial design and work closely with publishing houses and cultural organisations. We design books, magazines and catalogues for exhibitions and events, carefully shaping grids, typographic rhythm, readability and print quality."],
  ["Type Design","We design and develop typefaces. Over the past few years, we have created fonts such as K95 Alphabet, Herbert, Max Huber Alphabet, Stelvio Grotesk and July 01. Typography is a central part of our approach: it is identity, tone and personality."],
  ["Social Media","We design visual systems for social media, formats and templates, guidelines and assets that maintain consistency and recognisability over time."],
  ["Copywriting","Words are design. We write and structure messages that make a brand clearer, more credible and more memorable. From naming and tone of voice to website copy and campaign messaging, we work to find a voice that is consistent with the identity and suited to the audience."]
];
const team=[["Dario Leonardi","Co-founder / CEO"],["Danilo De Marco","Co-founder / Creative Director"],["Antonio Pontillo","Graphic Designer"],["Federica Musumeci","Copywriter / SMM"],["Daria Beleykanich","Project Manager / SMM"]];

const studioImages=[
  {
    "src": "./assets/studio_0204fec9c0.jpg",
    "alt": "Studio K95"
  },
  {
    "src": "./assets/Frame_46_2fa61c289a.webp",
    "alt": "Dario Leonardi"
  },
  {
    "src": "./assets/Danilo_f298765f8c.webp",
    "alt": "Danilo De Marco"
  },
  {
    "src": "./assets/Frame_72_3a2fc2c154.webp",
    "alt": "Antonio Pontillo"
  },
  {
    "src": "./assets/Federica_1617b41a1f.webp",
    "alt": "Federica Musumeci"
  },
  {
    "src": "./assets/Frame_74_a6b940cc91.webp",
    "alt": "Daria Beleykanich"
  }
];
const projectDetails=[
  {
    "slug": "mn-motorcycle-helmet-company",
    "gallery": [
      "./assets/cover_9f63b925ac.webp",
      "./assets/MN_Logo_5cfe018111.webp",
      "./assets/targa_1b0ba61770.webp",
      "./assets/biglietti_e833722bb2.webp",
      "./assets/mn_21644460d6.webp",
      "./assets/moto_corsa_ce5d0ef6f4.jpg",
      "./assets/mn_adv_1cd58c91c5.webp",
      "./assets/pack_75d2ce1b57.webp",
      "./assets/pack_full_5e805a8d8b.webp",
      "./assets/packaging_aperto_e7df64452b.webp",
      "./assets/pack_multi_4b70d9ee58.jpg",
      "./assets/Frame_76_248bf309f5.webp",
      "./assets/Frame_77_e1bfe20e06.webp",
      "./assets/1045_840985f329.webp",
      "./assets/mn_one_50311c51dd.webp",
      "./assets/coveramts_0ed2147794.webp"
    ],
    "paragraphs": [
      "(INFO) MN is a new Italian motorcycle helmet brand that combines technical performance with a minimalist, contemporary aesthetic. Our work focused on designing the brand’s entire visual ecosystem. The challenge was to create a visual language capable of living on 3D surfaces while remaining iconic, bold, and unmistakable in every expression.",
      "MN’s identity is rooted in geometric precision, high contrast, and a stripped-back visual rhythm.",
      "In a market often overwhelmed by graphic overload, we pursued a direction that is technical, essential, and distinctly contemporary, the kind of clarity that stands out through silence rather than excess.",
      "The MN monogram is built on a sharp, directional geometry. We designed the two letters to also function as a bold, standalone symbol immediately recognizable and visually impactful. Designed for high readability on curved surfaces, the logo becomes a structural element that anchors the entire visual system.",
      "The packaging system was designed to give each helmet model a strong, unmistakable presence through its own dedicated color."
    ],
    "descriptionIt": "Per MN, nuovo marchio italiano di caschi da moto, abbiamo progettato un ecosistema che comprende il marchio, la visual identity, packaging design"
  },
  {
    "slug": "amts-card",
    "gallery": [
      "./assets/coveramts_0ed2147794.webp",
      "./assets/tessere_beb9013ece.webp",
      "./assets/AMTS_2_bc3d635bf2.webp",
      "./assets/AMTS_7_d4cd3a217f.webp",
      "./assets/AMTS_9d00ff9c60.webp",
      "./assets/AMTS_6_479a99e364.webp",
      "./assets/AMTS_8_e2ca3d49a3.webp",
      "./assets/Frame_47_b43c8446df.webp"
    ],
    "paragraphs": [
      "(INFO) For AMTS (Azienda Metropolitana Trasporti e Sosta) in Catania, we worked on a series of pass cards designed for different user categories. A project that may seem simple at first glance, but is actually quite delicate: because when design becomes part of a public service, it needs to be clear, accessible, and recognizable, while also being able to speak to people in the right way.",
      "We started from three main categories: employees and family, former employees and spouse, and people with disabilities. From there, we built a visual system made of geometric shapes and gradients, in continuity with the AMTS visual identity."
    ],
    "descriptionIt": "Progetto di design per le tessere abbonamento AMTS Catania: un sistema visivo chiaro, accessibile e coerente, sviluppato da K95 per diverse categorie di utenti."
  },
  {
    "slug": "tap-2",
    "gallery": [
      "./assets/Frame_47_b43c8446df.webp",
      "./assets/branding_5553da29c9.webp",
      "./assets/construction_symbol_5e3938c86f.webp",
      "./assets/construction_symbol_b_89b921560a.webp",
      "./assets/astuccio_ef3a08cd54.webp",
      "./assets/1020_ee3159fcfc.webp",
      "./assets/1025_f7d6a6238b.webp",
      "./assets/Frame_49_ce00d9a4cd.webp",
      "./assets/Frame_50_97c1518384.webp",
      "./assets/portachiavi_e344471acb.jpg",
      "./assets/tap2_b9ac659e21.webp",
      "./assets/1034_c63d3dcf16.webp",
      "./assets/Frame_53_9a6c26724d.webp",
      "./assets/Frame_52_0c407ca6b9.webp",
      "./assets/1038_644c5d4422.webp",
      "./assets/Frame_55_d1b9c06478.webp"
    ],
    "paragraphs": [
      "(INFO) TAP2 is an AI-first ERP system born between Italy and Netherlands, designed to optimize paym​​​​​​​ent processing, employee scheduling, and data analysis, all through a mobile-first experience tailored to the restaurant industry. We were asked to create a brand identity that would resonate with a Dutch audience used to minimal and rigorous design, while still leaving room for international growth.",
      "Two stylized POS devices, viewed from the side, form the number 2, a core element of the brand’s name. The symbol is tilted at a 35° angle to suggest motion, digital flow and a tap gesture, a nod to fast interactions and real-time operations.",
      "The visual language combines strong geometry with soft gradients and 3D glassy elements to express clarity, depth and tech precision. The typography is clean and modern, designed for UI readability and brand consistency.",
      "The symbol adapts across different contexts: from app icons and product UI to physical devices and printed materials, maintaining clarity at any scale.",
      "We enriched the brand with 3D-styled visual assets representing the ecosystem around TAP2: credit cards, stylized POS terminals, digital coins and mobile phones, all rendered with a glass-reflection style."
    ],
    "descriptionIt": "Identità visiva progettata per TAP2, ERP AI-first per la ristorazione: un brand essenziale e flessibile che unisce pagamenti, gestione turni e dati aziendali."
  },
  {
    "slug": "acaf-riti-della-settimana-santa",
    "gallery": [
      "./assets/Frame_55_d1b9c06478.webp",
      "./assets/1049_c66b711771.webp",
      "./assets/Frame_60_3dacc9bb5b.webp",
      "./assets/Frame_61_ec4799d7ad.webp",
      "./assets/Mostra_10_24577749b7.webp",
      "./assets/Mostra_11_2bec3aa257.webp",
      "./assets/Frame_54_result_cb2c59b7b4.webp"
    ],
    "paragraphs": [
      "(INFO) We developed the visual identity for the exhibition “Rites of Holy Week in Sicily,” a group photography show curated by ACAF members and dedicated to one of the most intense and deeply rooted ritual traditions of Southern Italy. The project included the design of the poster, the catalogue, and a visual system able to support the content with respect, strength, and coherence.",
      "The idea behind the project was to find a precise balance between the sacred and the contemporary, avoiding both rhetorical emphasis and a purely decorative approach. We worked on an essential visual language in which typography was not just a supporting element, but a presence capable of engaging with the images and reinforcing their meaning.",
      "Graphic design thus became a tool to make devotion visible through design: a measured system, able to bring rhythm, intensity, and recognizability to the visual narrative. The poster and catalogue emerged from this tension between sacred art and contemporary typography, transforming the ritual into a respectful yet impactful visual experience."
    ],
    "descriptionIt": "Identità visiva per la mostra Riti della Settimana Santa in Sicilia: poster, catalogo e concept tipografico tra arte sacra e design contemporaneo."
  },
  {
    "slug": "cosmo",
    "gallery": [
      "./assets/Frame_54_result_cb2c59b7b4.webp",
      "./assets/1048_ba7288cc70.webp",
      "./assets/1042_930b15766a.webp",
      "./assets/scritta_3159c0e791.webp",
      "./assets/eb0947203440439_66976ae12360e_86499ac46a.webp",
      "./assets/1033bd203440439_66976ae1256eb_03798d6995.webp",
      "./assets/sedia_baea81b41a.webp",
      "./assets/sciarpa_ac146a6047.jpg",
      "./assets/e5d51d203440439_66976ae124d19_5515eb3ced.webp",
      "./assets/Framep_d86ff28246.webp",
      "./assets/Frame_pp_e2521d8e5c.webp",
      "./assets/1046_861b8f4daa.webp",
      "./assets/1047_c299d5f93a.webp",
      "./assets/Frame_67_cf6bf1ed7b.webp"
    ],
    "paragraphs": [
      "(INFO) Together with designer Gianni Famà, we developed the visual identity for Cosmo. Cosmo stands for Cosenza Micro Mondi, an initiative created to attract a new community to the city of Cosenza, Italy, by promoting authentic tourism and strengthening the deep connection with the local area.",
      "We developed a layered and engaging visual identity for COSMO. We imagined Cosenza as a cosmic map, where neighborhoods become the planets of a galaxy waiting to be explored. People are seen as astronauts, ready to discover the micro-realities that make the city unique.",
      "This project involved us for months, giving us the opportunity to dive deeply into the stories and activities of Cosenza. It was a compelling experience that allowed us to discover and tell the story of the city through the eyes of its people."
    ],
    "descriptionIt": "Identità visiva e narrazione per COSMO Cosenza Micro Mondi, progetto di place branding che racconta Cosenza come un microcosmo di quartieri, storie e comunità."
  },
  {
    "slug": "malattie-infettive",
    "gallery": [
      "./assets/Frame_67_cf6bf1ed7b.webp",
      "./assets/Frame_70_024a8e0c56.webp",
      "./assets/Frame_68_173082785f.webp",
      "./assets/Etinvest_identity_14_5617ee9010.webp",
      "./assets/Etinvest_identity_13_ef7f28eb04.webp",
      "./assets/Frame_62_fd64a2478f.webp"
    ],
    "paragraphs": [
      "(INFO) We designed the visual identity for the Infectious Disease Prevention Meetings, a project organized by AJS Connection within schools and correctional facilities across Sicily. A delicate context, in which visual communication had to translate scientific content and complex topics into a form that was accessible, clear, and capable of engaging different audiences.",
      "The core of the project was the development of a visual imagery in which 3D and motion design become tools for communication and public education. We created three-dimensional elements inspired by viral and microbiological forms, transforming them into graphic presences able to convey the subject in a direct yet non-didactic way.",
      "These 3D objects were not treated as simple illustrations, but as elements of a broader visual language: suspended, luminous, almost tactile forms designed to make visible what normally remains unseen. In this way, design took on a dual function: on one hand, attracting attention; on the other, helping people understand complex content through a strong, contemporary, and engaging aesthetic.",
      "The result is a visual system that shows how graphic design can go beyond decoration and become a true tool for awareness, culture, and prevention."
    ],
    "descriptionIt": "Identità visiva per gli Incontri sulla Prevenzione delle Malattie Infettive: poster, roll-up e brochure tra 3D design, divulgazione e sensibilizzazione"
  },
  {
    "slug": "etinvest",
    "gallery": [
      "./assets/Frame_62_fd64a2478f.webp",
      "./assets/1050_60e05dd026.webp",
      "./assets/1051_6ce5460ae2.webp",
      "./assets/Frame_63_fe8e63b1d9.webp",
      "./assets/1052_067737b0dd.webp",
      "./assets/1053_63a9a4a49e.webp",
      "./assets/Etinvest_identity_12_408a3eaaba.webp",
      "./assets/Etinvest_identity_11_72a6efde52.webp",
      "./assets/1055_a0ac14822a.webp",
      "./assets/Frame_66_b818f6d40a.webp",
      "./assets/Frame_65_a113dc2c8b.webp",
      "./assets/Frame_71_result_40d0807ab3.webp"
    ],
    "paragraphs": [
      "(INFO) We developed the visual identity for Etinvest, a Rome-based company operating in real estate investments, asset management, and short-term rentals. The project was designed to shape a brand able to communicate strategic vision, decisiveness, and a tailored approach for property owners looking to enhance the value of their assets.",
      "The symbol is based on a precise reference: the chess knight, the strategic piece that moves differently from all the others. It becomes a metaphor for the way Etinvest reads the market and acts with agility, precision, and foresight.",
      "Within the shape, a reflected E subtly emerges, becoming part of the structure rather than an added graphic sign. This principle guided the whole identity system: to create a visual language that is essential yet highly structured, where the mark could evolve into an architectural element, a visual pattern, and a spatial device.",
      "We developed a branding system that blends photography, typography, and geometric structures, avoiding trend-driven solutions in favor of a more stable and lasting visual grammar. The result is an identity that balances professional solidity with a sense of freedom, communicating reliability while also suggesting the value of a management approach that gives back time, space, and possibilities to those who entrust their assets to Etinvest."
    ],
    "descriptionIt": "Identità visiva progettata per Etinvest, brand attivo negli investimenti immobiliari, asset management e affitti brevi, con un sistema solido e duraturo"
  },
  {
    "slug": "wratislavia-cantans",
    "gallery": [
      "./assets/Frame_71_result_40d0807ab3.webp",
      "./assets/artwork_5efb2f6dd4.webp",
      "./assets/poster_a3a9bdc448.webp",
      "./assets/poster_stradale_6d8e4fc8fa.webp",
      "./assets/6x3_edd9d91be6.webp",
      "./assets/poster_musicista_47282b5a49.webp",
      "./assets/poster_busq_b2c76341e4.webp",
      "./assets/musicisti_8035405a95.webp",
      "./assets/social_a982fabbb8.webp",
      "./assets/cover_d4ed900b57.jpg"
    ],
    "paragraphs": [
      "(INFO) We developed the visual identity for Wratislavia Cantans 2021, the music festival held annually at the National Forum of Music in Wrocław, Poland. The 2021 edition was titled “Crossing Borders”, a theme deeply rooted in a specific historical moment marked by the global experience of the pandemic and by a profound redefinition of the very idea of boundaries.",
      "The concept is based on the idea that borders can be perceived both as limits and as crossings. If during the pandemic the notion of boundaries appeared fragile, unstable, and suddenly universal, in music the crossing of borders has always carried a different meaning: exchange, growth, hybridization, and openness.",
      "To translate this tension visually, we imagined sound waves moving through black lines of varying thickness, symbols of barriers, margins, and separation. Within the waves, color represents the force of art and music: an energy capable of dissolving limits, crossing them, and transforming them into possibility.",
      "The graphic system is built on a strong contrast between structure and fluidity, between blockage and movement, between rigidity and vibration. The result is a visual identity that interprets “Crossing Borders” as a visual experience of tension, hope, and openness, restoring music to its role as a universal language able to overcome every distance."
    ],
    "descriptionIt": "Identità visiva per Wratislavia Cantans 2021: un sistema grafico ispirato a onde sonore e confini, pensato per raccontare musica, speranza e apertura."
  },
  {
    "slug": "stelvio-grotesk",
    "gallery": [
      "./assets/cover_d4ed900b57.jpg",
      "./assets/artwork_1fbce97f31.webp",
      "./assets/Frame_41_1_34de393340.webp",
      "./assets/Frame_41_5ac46513fa.webp",
      "./assets/poster_3_7758b5e9d5.webp",
      "./assets/poster_a2a1f952a5.webp",
      "./assets/Frame_75_30f7d400f8.webp",
      "./assets/poster_4_59b7651cab.webp",
      "./assets/poster_1_3612af27c4.webp",
      "./assets/Frame_76_3ba38cf84a.webp",
      "./assets/Frame_78_19eeec6c6f.webp",
      "./assets/poster_5_351a08af60.webp",
      "./assets/poster_2_bdbcd9e9f2.webp",
      "./assets/OD_result_e11bf9e2e6.webp"
    ],
    "paragraphs": [
      "(INFO) Stelvio Grotesk is a contemporary sans serif typeface born from the meeting of the rigorous tradition of classic Swiss grotesks and the sensibility of Italian typographic heritage. Designed for Studio K95, the font develops an essential, precise, and versatile language, conceived to perform across editorial contexts as well as brand identity, visual communication, and typographic composition.",
      "The project stems from an in-depth study of the great historical grotesks, particularly Akzidenz Grotesk, Helvetica, and Univers, and positions itself within a cultural lineage where modernist clarity հանդիպ meets a more authorial and Mediterranean sensibility.",
      "The inspiration is not only typographic but also conceptual: the site connects Stelvio Grotesk to the legacy of Massimo Vignelli’s Unigrid system and, more broadly, to the dialogue between Italian and Swiss visual culture that shaped a fundamental part of 20th-century design. Within this balance of order, function, and identity, the typeface takes its place: a rational sans serif, yet not neutral; rigorous, but capable of maintaining a distinctive and recognizable personality."
    ],
    "descriptionIt": "Stelvio Grotesk è un font sans serif contemporaneo che unisce rigore svizzero e sensibilità italiana, ideale per editoriali, branding e comunicazione visiva."
  },
  {
    "slug": "ortigia-design",
    "gallery": [
      "./assets/OD_result_e11bf9e2e6.webp",
      "./assets/poster_stradale_995c2ab5f9.webp",
      "./assets/poster_6726025bab.webp",
      "./assets/poster_3_23fdf5735c.webp",
      "./assets/6x3_2_7208f33209.webp",
      "./assets/poster_4_69be56b0a7.webp",
      "./assets/poster_stradale_1_f7f9b4912a.webp",
      "./assets/6x3_fa1e8f3a51.webp",
      "./assets/6x3_3_ad0034f6e8.webp",
      "./assets/6x3_4_1def8f34f2.webp",
      "./assets/poster_2_bcec9a0c3b.webp",
      "./assets/poster_5_7c1e5e7b48.webp",
      "./assets/6x3_5_aeb6f2f931.webp",
      "./assets/Frame_414_a9532ec503.webp",
      "./assets/signage_night_eef3901484.webp",
      "./assets/smm_8a7307117e.webp",
      "./assets/cover_6cc5e46bed.jpg"
    ],
    "paragraphs": [
      "(INFO) Ortigia Design is a design event that took place on Ortigia Island, Syracuse, Italy from 22 to 26 September 2021. The event involved some important design brands such as Bertone Design, Man To Design, San Lorenzo Yachts, architects and designers from all over the world. The event organisers asked us to design the identity of the first edition of the festival. The aim was to design a brand linked to the territory, but capable of conveying a sense of design.",
      "Taking two simple geometric shapes, square and circle, as a model, we drew an O and a D full, initials of the words \"Ortigia\" and \"Design\", joining them together to obtain a first simple symbol.",
      "During the five days of the event, Ortigia became the meeting point of world design. That is why we turned the O into a globe, whose lines converge in the centre, it also appears as a 3D design object close to the concept of Optical Art. We wanted a symbol that would attract the public's attention, that would become strong and recognisable even if not accompanied by the logotype.",
      "We chose to colour the O in cyan, to recall the colour of the sky and the sea, and the D in a warm yellow, for the colours of the island, whose architecture composed mainly of white stone actively interacts with the reflections of the sun. Finally, we slightly overlapped the two symbols, obtaining a chromatic and overprinting effect that characterised Italian graphics and design from the 1960s onwards."
    ],
    "descriptionIt": "Identità visiva per Ortigia Design 2021, festival internazionale a Siracusa: un brand geometrico e territoriale tra optical art, colore e cultura del progetto."
  },
  {
    "slug": "massoneria-e-fascismo",
    "gallery": [
      "./assets/cover_6cc5e46bed.jpg",
      "./assets/artwork_9d8e81d506.jpg",
      "./assets/poster1_7b049502fe.jpg",
      "./assets/poster2_e1334623b4.jpg",
      "./assets/poster_stradale_87f94d5c45.jpg",
      "./assets/poster_stradale2_3050c4092b.jpg",
      "./assets/segnlibro_48edaa60be.jpg",
      "./assets/premio_4b64c4b3f4.jpg",
      "./assets/cover_result_844388a4d0.webp"
    ],
    "paragraphs": [
      "(INFO) For the presentation of “Freemasonry and Fascism” by Fulvio Conti, held in Catania on July 11, 2025, we designed a visual identity meant to accompany a cultural event with strong historical and symbolic weight. The project was born from the need to create a communication system able to go beyond simple information, shaping a graphic language consistent with the density of the subject matter.",
      "The idea behind the project was to combine typographic rigor, bold colors, and symbolic references into a visual language able to evoke the complexity of historical memory without relying on illustrative or overly didactic solutions. The goal was to build a graphic presence that felt essential yet intense, capable of suggesting the weight of the content through balance, tension, and formal control.",
      "The design was conceived as an extension of the subject itself: not as decoration, but as a tool of interpretation. In this way, graphic design becomes an active part of the narrative, guiding the audience into a visual imagination shaped by research, memory, and historical awareness. A project that confirms our vision of cultural communication: when design meets thought, it becomes storytelling."
    ],
    "descriptionIt": "Identità visiva per la presentazione del libro Massoneria e Fascismo di Fulvio Conti: manifesto e materiali grafici tra rigore tipografico e memoria storica."
  },
  {
    "slug": "herbert-typeface",
    "gallery": [
      "./assets/cover_result_844388a4d0.webp",
      "./assets/font_brochure_f7aba53913.webp",
      "./assets/AMTS_28_result_5d358d940d.webp",
      "./assets/AMTS_29_result_8dc48487f8.webp",
      "./assets/artwork_result_971905e9dc.webp",
      "./assets/typedesign_a_catania_2815f988ae.webp",
      "./assets/Frame_41_result_b4af84d8ca.webp",
      "./assets/Frame_81_result_48ef37b74f.webp",
      "./assets/Herbert_font_specimen_2b45048348.webp",
      "./assets/Type_design_catania_f3b83d157d.webp",
      "./assets/Marocco_18112fcea6.webp"
    ],
    "paragraphs": [
      "(INFO) Herbert is a display typeface designed by Danilo De Marco for Studio K95, born from a formal research on the relationship between elegance, contrast and the expressive power of letterforms. Its construction draws from the Didone tradition, reinterpreted through a sharp, contemporary and highly scenic visual language. Thin strokes and bold contrasts create a strong visual tension, making Herbert particularly suitable for headlines, posters, visual identities and impactful typographic compositions.",
      "The project comes from the idea of treating typography not only as a functional tool, but as an autonomous visual matter. In Herbert, each letter becomes a graphic form capable of building rhythm, contrast and presence. The name is a tribute to Herb Lubalin, a key figure in the history of American graphic design, whose work showed how typography could move beyond simple readability and become language, image and composition.",
      "Herbert follows this direction: an elegant and assertive display font, designed for projects where typography takes on a leading role. Its thin, vertical and strongly contrasted forms build a sophisticated visual identity, ideal for headlines, posters, editorial design and graphic systems where text does not simply support the image, but becomes the image itself."
    ],
    "descriptionIt": "Herbert è un font progettato da Danilo De Marco: un carattere tipografico elegante, ad alto contrasto, pensato per titoli, poster e identità visive."
  },
  {
    "slug": "marocco",
    "gallery": [
      "./assets/Marocco_18112fcea6.webp",
      "./assets/artwork_74d1777c76.webp",
      "./assets/poster_677e56cb0a.webp",
      "./assets/poster_2_6de50feedc.webp",
      "./assets/poster_stradale_fb71d8ae52.webp",
      "./assets/poster_1_3bc3ff3b74.webp",
      "./assets/poster_3_3ea01080e2.webp",
      "./assets/poster_stradale_1_0d069f9076.webp",
      "./assets/poster_stradale_3_d9c9298423.webp",
      "./assets/poster_stradale_4_afc7f0cb75.webp",
      "./assets/poster_stradale_5_2b31760e00.webp",
      "./assets/poster_stradale_6_ab35375934.webp",
      "./assets/poster_stradale_7_067df93627.webp",
      "./assets/cover_2951a37252.webp"
    ],
    "paragraphs": [
      "(INFO) We designed the visual identity for the exhibition and photo book “Morocco” by photographer Salvo Canuti, an editorial and visual project born from a journey through Morocco and built around images able to convey the strength of an ancient culture, rich in colors, atmospheres, and sensory impressions. The project involved the creation of a visual system able to support both the exhibition and editorial dimensions of the work, connecting photography, communication, and graphic structure.",
      "The idea behind the project was to build a visual identity that would not simply present the book and the exhibition, but would evoke the very substance of the photographic reportage. For this reason, we selected some of the most powerful and evocative images from the book, identifying one main shot to become the central element of the communication.",
      "This image was reworked in negative, transforming it into a visual sign able to suggest at once the language of photography, the act of taking a picture, and the depth of Salvo Canuti’s gaze. The result is an essential yet atmospheric graphic system, where photography is not merely displayed, but reinterpreted in order to strengthen its evocative power and build an identity that is coherent, intense, and recognizable."
    ],
    "descriptionIt": "Identità visiva per la mostra e il photo book Marocco di Salvo Canuti: poster, banner e grafica editoriale costruiti attorno a una fotografia evocativa"
  },
  {
    "slug": "compagnia-nino-martoglio",
    "gallery": [
      "./assets/cover_2951a37252.webp",
      "./assets/poster_93894b77f6.webp",
      "./assets/poster_4_322560d964.webp",
      "./assets/artwork_db2eedccba.webp",
      "./assets/poster_stradale_84b629c0b4.webp",
      "./assets/poster_stradale_1_3d2b503149.webp",
      "./assets/poster_1_af56083d78.webp",
      "./assets/poster_5_631561c9dc.webp",
      "./assets/poster_stradale_2_23b539c877.webp",
      "./assets/poster_2_8b3c3d49f4.webp",
      "./assets/poster_3_b06b8a1261.webp",
      "./assets/cover_result_9dbc845c2b.webp"
    ],
    "paragraphs": [
      "(INFO) The visual identity designed for Compagnia Teatrale Nino Martoglio emerges from a dialogue between memory and contemporary synthesis: the face of Nino Martoglio is transformed into an essential graphic sign, paired with the MN monogram inscribed within a circle, while illustrations, geometric shapes, typography, and color build a coherent and recognizable system capable of narrating the different theatre seasons while preserving continuity and character.",
      "For the 2017–2018 season, we handled the restyling of the company’s visual identity and the graphic design of the entire seasonal communication. The new logo was developed through the reworking of Nino Martoglio’s face, vectorized and distilled into a distinctive visual sign, paired with the MN monogram placed inside a circle.",
      "For the communication of the four productions in the season programme, we developed a visual language based on custom illustrations, designed to convey the atmosphere and character of each play. Onto these images, we overlaid a system of geometric shapes, especially circles and rectangles, used to organize information and create a clear, recognizable composition consistent with the brand identity.",
      "For the 2018–2019 season, we continued the work developed in the previous edition, strengthening the visual identity of Compagnia Teatrale Nino Martoglio through a coherent evolution of the graphic system.",
      "We retained the distinctive elements already introduced, the color palette, typographic structure, and the use of illustrations drawn from vintage books, while simplifying the editorial design to respond to broader production needs and a greater focus on printing costs."
    ],
    "descriptionIt": "Progetto di identità visiva per la Compagnia Teatrale Nino Martoglio: restyling del marchio e comunicazione delle stagioni teatrali 2017–2018 e 2018–2019."
  },
  {
    "slug": "casa-comfort-arreda",
    "gallery": [
      "./assets/cover_result_9dbc845c2b.webp",
      "./assets/3_result_4c7ffa19a9.webp",
      "./assets/5a_result_0b29592c8a.webp",
      "./assets/5b_result_676df64c7a.webp",
      "./assets/6b_result_ecac6ed29a.webp",
      "./assets/7a_result_044121b17b.webp",
      "./assets/7c_result_9b5cf42706.webp",
      "./assets/cover_f3fc78436b.webp"
    ],
    "paragraphs": [
      "(INFO) Casa Comfort Arreda is a furniture showroom in Catania specializing in home interiors, from living areas to bedrooms, from kitchens to furnishing accessories. To present its offer in a clearer, more elegant and contemporary way, we designed and developed a custom showcase website, created to display products, brands, promotions and services through a fluid and engaging digital experience.",
      "The project was born from the need to turn the website into a more evolved presentation tool than a simple online catalogue. The aim was to create a journey capable of guiding potential customers through the Casa Comfort Arreda world: not just furniture and accessories, but interiors, living solutions, selected brands and services designed to support every stage of the decision-making process. For this WordPress-based website, we developed a custom theme with a strong focus on interaction and the use of modern technologies. Every animation was designed to guide the eye, enhance the content and make the exploration of each section feel more natural. Movement is not treated as mere decoration, but as part of the narrative: it helps users find their way, discover the categories and perceive the contemporary character of the showroom."
    ],
    "descriptionIt": "Sito vetrina per Casa Comfort Arreda, pensato per raccontare prodotti, marchi e servizi dello showroom attraverso una navigazione interattiva e contemporanea"
  },
  {
    "slug": "light-in-the-darkness",
    "gallery": [
      "./assets/cover_f3fc78436b.webp",
      "./assets/Light_in_the_Darkness_UI_11_b97a405a47.webp",
      "./assets/4_d041c75c26.webp",
      "./assets/5_B_57083a45e1.webp",
      "./assets/5_C_ebff1509b1.webp",
      "./assets/cover_result_a4dd376436.webp"
    ],
    "paragraphs": [
      "(INFO) Light in the Darkness is a digital design case study that explores the relationship between light, darkness, and human perception through code, artificial intelligence, and visual culture. A project that combines graphic experimentation and digital interaction into an immersive experience designed to exist both online and in the physical dimension of print.",
      "Born from the intersection of AI, visual design, and front-end development, the project takes shape as a series of ten posters inspired by horror cinema and the unsettling language of cult films, turning the image into an ambiguous, unstable territory open to multiple layers of interpretation.",
      "At the core of the project is the duality of perception: each poster is designed to contain two images, two tensions, two opposing meanings—good and evil, light and shadow, visible and hidden. Through a red or blue filter, physical or digital, the image shifts and reveals its complementary side.",
      "On the website, developed in Vue and Nuxt, this principle becomes an interactive experience: the cursor turns into a filter, and the interface guides the user through a visual narrative in constant transformation. In this way, the project also becomes an exploration of UI and UX design, where aesthetics, behavior, and code coexist in balance."
    ],
    "descriptionIt": "Light in the Darkness è un case study di digital design che unisce AI, codice, cinema horror, UI/UX e sperimentazione visiva."
  },
  {
    "slug": "bohemian-rhapsody",
    "gallery": [
      "./assets/cover_result_a4dd376436.webp",
      "./assets/artwork_result_10981f016d.webp",
      "./assets/AMTS_27_result_4e840dd778.webp",
      "./assets/artwork_1_result_81eb1b6c35.webp",
      "./assets/AMTS_20_result_6df743e308.webp",
      "./assets/AMTS_22_result_4adb12760f.webp",
      "./assets/cover_result_c45847d45a.webp"
    ],
    "paragraphs": [
      "(INFO) The theatre company Tutto Esaurito entrusted us with the creation of the visual world of Bohemian Rhapsody, a musical comedy set in a dystopian future where a group of rebels attempts to rewrite the rules through the music of Queen. We developed a visual system capable of translating this narrative tension into a clear, recognizable, and consistent language across all levels of communication.",
      "The project is built around a fracture: oppression and rebirth, control and freedom, imposed order and creative impulse. This duality takes shape through a vertical visual landscape: purple slips into red, growing denser until it becomes smoke, ruins and burning matter. It is the sign of a world consuming itself, rigidly controlled yet already collapsing. Above, the space opens up. The logo emerges among the clouds like a threshold, a passage towards possibility: from a closed system to an open space, from imposed silence to a voice returning to existence. The identity becomes a coherent narrative system, applied across posters, flyers, programme booklets and merchandising."
    ],
    "descriptionIt": "Identità visiva per Bohemian Rhapsody: un progetto di branding teatrale che traduce un futuro distopico in un sistema visivo tra oppressione e rinascita."
  },
  {
    "slug": "july-01-typeface",
    "gallery": [
      "./assets/cover_result_c45847d45a.webp",
      "./assets/artwork_result_fdda8068fb.webp",
      "./assets/AMTS_30_result_1e4fa46ea8.webp",
      "./assets/AMTS_31_result_353912b151.webp",
      "./assets/artwork_1_result_dde0c6a37a.webp",
      "./assets/artwork_2_result_e03e5b3b2a.webp",
      "./assets/Frame_82_result_8805864269.webp",
      "./assets/AMTS_33_result_1f266c4a29.webp",
      "./assets/AMTS_32_result_87ec9ecef9.webp",
      "./assets/July_type_design_13a6a86a72.webp",
      "./assets/July_font_design_31b0b0a919.webp",
      "./assets/Frame_41_result_a4975c56f7.webp",
      "./assets/cover_feff9a3847.webp"
    ],
    "paragraphs": [
      "(INFO) July 01 is a display typeface with an elegant and assertive visual language, born from the meeting point between vintage references and contemporary sensibility. Its high-contrast structure recalls the Bodonian tradition, while reinterpreting it through more graphic, irregular and distinctive forms. The result is a typeface designed to give visual strength to headlines, covers, posters, magazines, websites and typographic compositions where letterforms become the main visual element.",
      "The concept behind July 01 is built around contrast: between classic and modern, typographic rigor and expressive character, formal elegance and graphic impact.",
      "Vertical and horizontal strokes interact through strong differences in weight, creating a visual tension that places the font close to the Bodonian family. Some letters have a more condensed structure, while others open up with wider proportions, generating a deliberately dynamic typographic rhythm.",
      "July 01 is mainly conceived as a graphic font. It is not designed for long texts or very small sizes, but for contexts where typography needs presence, recognizability and narrative strength: headlines, visual identities, artwork, editorial design and high-impact digital layouts."
    ],
    "descriptionIt": "July 01 è un font display dal carattere vintage e contemporaneo, progettato per titoli, artwork, magazine e composizioni tipografiche ad alto impatto."
  },
  {
    "slug": "al-rappresentanze",
    "gallery": [
      "./assets/cover_feff9a3847.webp",
      "./assets/artwork_1123f5ea95.webp",
      "./assets/poster_3_da19d2ca1c.webp",
      "./assets/poster_4836a26dfe.webp",
      "./assets/artwork_1_e893eaa3ae.webp",
      "./assets/artwork_2_e8de1d08e9.webp",
      "./assets/poster_1_b198ef249f.webp",
      "./assets/poster_4_3934359df7.webp",
      "./assets/artwork_3_67ef6e8b93.webp",
      "./assets/poster_2_af8f5ad055.webp",
      "./assets/poster_5_2be8be1377.webp",
      "./assets/artwork_4_56b46d4173.webp",
      "./assets/artwork_5_c343dbc20e.webp",
      "./assets/artwork_6_296832128d.webp",
      "./assets/artwork_7_2a0417c15c.webp",
      "./assets/fantoni_result_c327b5af5b.webp"
    ],
    "paragraphs": [
      "(INFO) AL Rappresentanze is an Italian company founded in 2005, specializing in the production and distribution of spare parts and accessories for cars and motorcycles. Over the years, the company has developed its offer through three sub-brands sharing the AL suffix: AL Car, AL Helmets, and AL Batteries.",
      "The client asked us to develop a rebranding project capable of modernizing the existing identity, taking the brand beyond the Italian market and making it more competitive on an international level.",
      "The previous logo, built mainly around the AL monogram and the Rappresentanze logotype, relied on an outdated visual language filled with 3D effects and decorative elements. This affected its readability at smaller sizes and made its application across products and packaging more difficult, especially due to the lack of effective positive and negative versions.",
      "Our work focused on creating a more essential, contemporary, and versatile identity, able to give the brand greater authority, recognizability, and visual consistency across every touchpoint.",
      "For the packaging system, we developed an approach that could remain coherent with the brand identity while introducing a flexible structure, easily adaptable across different product lines."
    ],
    "descriptionIt": "Rebranding di AL Rappresentanze: un nuovo sistema visivo tra logo, brand identity e packaging design per un marchio italiano di accessori auto e moto."
  },
  {
    "slug": "agenzia-progetta-fantoni",
    "gallery": [
      "./assets/fantoni_result_c327b5af5b.webp",
      "./assets/3_result_2b34a44599.webp",
      "./assets/5a_result_fc8d00a3c7.webp",
      "./assets/5b_result_e846a775a8.webp",
      "./assets/7a_result_5390b8b5bf.webp",
      "./assets/7c_result_272bc07539.webp",
      "./assets/cover_9f63b925ac.webp"
    ],
    "paragraphs": [
      "(INFO) Agenzia Progetta is a company specialized in the design and supply of Fantoni solutions for offices, public spaces and high-performance environments. To communicate its expertise and the technical value of the products it represents, we designed and developed a custom website capable of presenting the agency’s identity, Fantoni collections, completed projects and main areas of intervention.",
      "The project was born from the need to turn the website into a digital tool capable of expressing Agenzia Progetta’s technical expertise and design culture. The goal was not to create a simple institutional website, but a clear, dynamic and functional platform designed to guide architects, companies and clients through Fantoni solutions and the services offered by the agency. The structure organizes technical content, images, product categories and completed projects into a fluid and easily navigable experience. The theme was developed from scratch, with custom code and a strong focus on interaction.",
      "Animations, transitions and scroll movements guide the user through the navigation, enhancing the content without making the experience feel heavy. The result is an immersive and structured website, designed to position Agenzia Progetta as a Fantoni reference point in Catania and Eastern Sicily."
    ],
    "descriptionIt": "Sito web progettato per Agenzia Progetta, rivenditore Fantoni. un’esperienza digitale immersiva per la vendita di arredamenti d'ufficio."
  }
];

const awards=[
  {
    "project": "K95.it - '26",
    "award": "Site of the Day",
    "company": "Awwwards",
    "year": "2026"
  },
  {
    "project": "K95.it - '26",
    "award": "FWA of the day",
    "company": "The FWA",
    "year": "2026"
  },
  {
    "project": "K95.it - '26",
    "award": "Website of the day",
    "company": "CSS Design Awards",
    "year": "2026"
  },
  {
    "project": "K95.it - '26",
    "award": "Muzli Honor",
    "company": "Muzli",
    "year": "2026"
  },
  {
    "project": "Lightinthedarkness.it",
    "award": "Website of the day",
    "company": "CSS Design Awards",
    "year": "2025"
  },
  {
    "project": "Lightinthedarkness.it",
    "award": "FWA of the day",
    "company": "The FWA",
    "year": "2025"
  },
  {
    "project": "Lightinthedarkness.it",
    "award": "Muzli Honor",
    "company": "Muzli",
    "year": "2025"
  },
  {
    "project": "Progetta.it",
    "award": "CSS of the Day",
    "company": "CSS Design Awards",
    "year": "2024"
  },
  {
    "project": "Progetta.it",
    "award": "DDA of the Week",
    "company": "Digital Design Award",
    "year": "2024"
  },
  {
    "project": "Progetta.it",
    "award": "Web Design Appreciation",
    "company": "Orpetron",
    "year": "2024"
  },
  {
    "project": "Danilodemarco.com - Ed. 2024",
    "award": "Website of the Day",
    "company": "CSS Design fo the Days",
    "year": "2024"
  },
  {
    "project": "Danilodemarco.com - Ed. 2024",
    "award": "DDA of the Week",
    "company": "Digital Design Award",
    "year": "2024"
  },
  {
    "project": "Stelvio.k95.it",
    "award": "Site of the Day",
    "company": "Awwwards",
    "year": "2020"
  },
  {
    "project": "Ortigia Design",
    "award": "ADI Index",
    "company": "ADI",
    "year": "2022"
  },
  {
    "project": "Humanity",
    "award": "Among the 40 winners",
    "company": "Poster Heores",
    "year": "2022"
  },
  {
    "project": "Font.k95.it/july01",
    "award": "Site of the Day",
    "company": "Awwwards",
    "year": "2022"
  },
  {
    "project": "Font.k95.it/july01",
    "award": "Developer Award",
    "company": "Awwwards",
    "year": "2022"
  },
  {
    "project": "Font.k95.it/july01",
    "award": "Website of the Day",
    "company": "CSS Design Awards",
    "year": "2022"
  },
  {
    "project": "Font.k95.it/july01",
    "award": "DDA of the Week",
    "company": "Digital Design Award",
    "year": "2022"
  },
  {
    "project": "Font.k95.it/july01",
    "award": "DDA of the Year",
    "company": "Digital Design Award",
    "year": "2022"
  },
  {
    "project": "Exgalleria.it",
    "award": "Website of the Day",
    "company": "CSS Design Award",
    "year": "2022"
  },
  {
    "project": "Exgalleria.it",
    "award": "DDA of the Week",
    "company": "Digital Design Award",
    "year": "2022"
  },
  {
    "project": "K95.it - '21",
    "award": "Site of the Day",
    "company": "Awwwards",
    "year": "2021"
  },
  {
    "project": "K95.it - '21",
    "award": "Mobile Excellence",
    "company": "Awwwards",
    "year": "2021"
  },
  {
    "project": "K95.it - '21",
    "award": "Website of the Day",
    "company": "CSS Design Awards",
    "year": "2021"
  },
  {
    "project": "K95.it - '21",
    "award": "Developer Award",
    "company": "Awwwards",
    "year": "2021"
  },
  {
    "project": "K95.it - '21",
    "award": "DDA of the Week",
    "company": "Digital Design Award",
    "year": "2021"
  },
  {
    "project": "K95.it - '21",
    "award": "Sit of the Day",
    "company": "Mindsparkle Mind",
    "year": "2021"
  },
  {
    "project": "Stelvio.k95.it",
    "award": "Developer Award",
    "company": "Awwwards",
    "year": "2020"
  },
  {
    "project": "Stelvio.k95.it",
    "award": "Mobile Excellence",
    "company": "Awwwards",
    "year": "2020"
  },
  {
    "project": "Stelvio.k95.it",
    "award": "Website of the Day",
    "company": "CSS Design Awards",
    "year": "2020"
  },
  {
    "project": "Stelvio.k95.it",
    "award": "DDA of the Week",
    "company": "Digital Design Award",
    "year": "2020"
  },
  {
    "project": "Stelvio.k95.it",
    "award": "DDA of the Year",
    "company": "Digital Design Award",
    "year": "2020"
  },
  {
    "project": "Stelvio.k95.it",
    "award": "FWA of the Day",
    "company": "The FWA",
    "year": "2020"
  },
  {
    "project": "Danilodemarco.it - Ed. 2019",
    "award": "Website of the Day",
    "company": "CSS Design Awards",
    "year": "2019"
  },
  {
    "project": "Danilodemarco.it - Ed. 2019",
    "award": "Site of the Day",
    "company": "Mindsparkle Mag",
    "year": "2019"
  },
  {
    "project": "Herbert Typeface Posters",
    "award": "Bronze",
    "company": "IDA Design Award",
    "year": "2019"
  },
  {
    "project": "Compagna Teatrale Martoglio",
    "award": "Silver",
    "company": "Indigo Design Award",
    "year": "2018"
  },
  {
    "project": "Piero Dorazio Exhibition",
    "award": "Silver",
    "company": "Indigo Design Award",
    "year": "2018"
  },
  {
    "project": "Aganè Typeface",
    "award": "Winner",
    "company": "IF Design Award",
    "year": "2017"
  },
  {
    "project": "Rachel Typeface",
    "award": "Gold",
    "company": "Indigo Design Award",
    "year": "2015"
  }
];

const imageSizes={"1020_ee3159fcfc.webp": [1800, 1060], "1025_f7d6a6238b.webp": [1800, 1060], "1033bd203440439_66976ae1256eb_03798d6995.webp": [1400, 802], "1034_c63d3dcf16.webp": [1800, 1060], "1038_644c5d4422.webp": [1800, 1060], "1042_930b15766a.webp": [1920, 1282], "1045_840985f329.webp": [1080, 1350], "1046_861b8f4daa.webp": [1920, 1354], "1047_c299d5f93a.webp": [1920, 1444], "1048_ba7288cc70.webp": [1920, 2228], "1049_c66b711771.webp": [1920, 1178], "1050_60e05dd026.webp": [1920, 1178], "1051_6ce5460ae2.webp": [1920, 1178], "1052_067737b0dd.webp": [1920, 1178], "1053_63a9a4a49e.webp": [1920, 1178], "1055_a0ac14822a.webp": [1920, 1178], "3_result_2b34a44599.webp": [1600, 900], "3_result_4c7ffa19a9.webp": [1600, 900], "4_d041c75c26.webp": [1920, 1080], "5a_result_0b29592c8a.webp": [1600, 900], "5a_result_fc8d00a3c7.webp": [1600, 900], "5b_result_676df64c7a.webp": [1600, 900], "5b_result_e846a775a8.webp": [1600, 900], "5_B_57083a45e1.webp": [1080, 1350], "5_C_ebff1509b1.webp": [1080, 1350], "6b_result_ecac6ed29a.webp": [1600, 1086], "6x3_2_7208f33209.webp": [1920, 1346], "6x3_3_ad0034f6e8.webp": [1920, 1123], "6x3_4_1def8f34f2.webp": [1920, 1123], "6x3_5_aeb6f2f931.webp": [1920, 1123], "6x3_edd9d91be6.webp": [1920, 1178], "6x3_fa1e8f3a51.webp": [1920, 1178], "7a_result_044121b17b.webp": [1280, 1600], "7a_result_5390b8b5bf.webp": [1080, 1350], "7c_result_272bc07539.webp": [1080, 1350], "7c_result_9b5cf42706.webp": [1280, 1600], "AMTS_20_result_6df743e308.webp": [1080, 1350], "AMTS_22_result_4adb12760f.webp": [1080, 1350], "AMTS_27_result_4e840dd778.webp": [1080, 1350], "AMTS_28_result_5d358d940d.webp": [1280, 1600], "AMTS_29_result_8dc48487f8.webp": [1280, 1600], "AMTS_2_bc3d635bf2.webp": [1080, 1350], "AMTS_30_result_1e4fa46ea8.webp": [1280, 1600], "AMTS_31_result_353912b151.webp": [1280, 1600], "AMTS_32_result_87ec9ecef9.webp": [1280, 1600], "AMTS_33_result_1f266c4a29.webp": [1280, 1600], "AMTS_6_479a99e364.webp": [1080, 1350], "AMTS_7_d4cd3a217f.webp": [1080, 1350], "AMTS_8_e2ca3d49a3.webp": [1080, 1350], "AMTS_9d00ff9c60.webp": [1920, 1080], "artwork_1123f5ea95.webp": [1920, 1080], "artwork_1fbce97f31.webp": [1920, 1306], "artwork_1_e893eaa3ae.webp": [1920, 1080], "artwork_1_result_81eb1b6c35.webp": [1920, 1306], "artwork_1_result_dde0c6a37a.webp": [1600, 917], "artwork_2_e8de1d08e9.webp": [1920, 1277], "artwork_2_result_e03e5b3b2a.webp": [1600, 1149], "artwork_3_67ef6e8b93.webp": [1920, 1277], "artwork_4_56b46d4173.webp": [1920, 1277], "artwork_5efb2f6dd4.webp": [1920, 1080], "artwork_5_c343dbc20e.webp": [1920, 1277], "artwork_6_296832128d.webp": [1920, 1277], "artwork_74d1777c76.webp": [1920, 1080], "artwork_7_2a0417c15c.webp": [1920, 1277], "artwork_9d8e81d506.jpg": [1920, 1080], "artwork_db2eedccba.webp": [1920, 1080], "artwork_result_10981f016d.webp": [1920, 1306], "artwork_result_971905e9dc.webp": [1920, 1658], "artwork_result_fdda8068fb.webp": [1600, 1088], "astuccio_ef3a08cd54.webp": [1080, 1350], "biglietti_e833722bb2.webp": [1080, 1350], "branding_5553da29c9.webp": [1920, 1080], "construction_symbol_5e3938c86f.webp": [1800, 1060], "construction_symbol_b_89b921560a.webp": [1800, 1060], "coveramts_0ed2147794.webp": [1000, 1357], "cover_2951a37252.webp": [1000, 1357], "cover_6cc5e46bed.jpg": [1000, 1357], "cover_9f63b925ac.webp": [1000, 1357], "cover_d4ed900b57.jpg": [1000, 1357], "cover_f3fc78436b.webp": [1000, 1357], "cover_feff9a3847.webp": [1000, 1357], "cover_result_844388a4d0.webp": [1000, 1357], "cover_result_9dbc845c2b.webp": [1179, 1600], "cover_result_a4dd376436.webp": [1000, 1357], "cover_result_c45847d45a.webp": [1179, 1600], "Danilo_f298765f8c.webp": [796, 1024], "e5d51d203440439_66976ae124d19_5515eb3ced.webp": [1400, 1092], "eb0947203440439_66976ae12360e_86499ac46a.webp": [1200, 821], "Etinvest_identity_11_72a6efde52.webp": [1080, 1350], "Etinvest_identity_12_408a3eaaba.webp": [1080, 1350], "Etinvest_identity_13_ef7f28eb04.webp": [1080, 1350], "Etinvest_identity_14_5617ee9010.webp": [1080, 1350], "fantoni_result_c327b5af5b.webp": [1000, 1357], "Federica_1617b41a1f.webp": [796, 1024], "font_brochure_f7aba53913.webp": [1600, 1088], "Framep_d86ff28246.webp": [1069, 1350], "Frame_414_a9532ec503.webp": [1920, 1263], "Frame_41_1_34de393340.webp": [1920, 1811], "Frame_41_5ac46513fa.webp": [1920, 1331], "Frame_41_result_a4975c56f7.webp": [1121, 1600], "Frame_41_result_b4af84d8ca.webp": [1600, 1158], "Frame_46_2fa61c289a.webp": [796, 1024], "Frame_47_b43c8446df.webp": [1000, 1357], "Frame_49_ce00d9a4cd.webp": [1080, 1350], "Frame_50_97c1518384.webp": [1080, 1350], "Frame_52_0c407ca6b9.webp": [1080, 1350], "Frame_53_9a6c26724d.webp": [1080, 1350], "Frame_54_result_cb2c59b7b4.webp": [1000, 1357], "Frame_55_d1b9c06478.webp": [1000, 1357], "Frame_60_3dacc9bb5b.webp": [1080, 1350], "Frame_61_ec4799d7ad.webp": [1080, 1350], "Frame_62_fd64a2478f.webp": [1000, 1357], "Frame_63_fe8e63b1d9.webp": [1080, 1350], "Frame_65_a113dc2c8b.webp": [1080, 1350], "Frame_66_b818f6d40a.webp": [1080, 1350], "Frame_67_cf6bf1ed7b.webp": [1000, 1357], "Frame_68_173082785f.webp": [1080, 1350], "Frame_70_024a8e0c56.webp": [1080, 1350], "Frame_71_result_40d0807ab3.webp": [1000, 1357], "Frame_72_3a2fc2c154.webp": [796, 1024], "Frame_74_a6b940cc91.webp": [796, 1024], "Frame_75_30f7d400f8.webp": [1920, 1331], "Frame_76_248bf309f5.webp": [1920, 1207], "Frame_76_3ba38cf84a.webp": [1920, 1331], "Frame_77_e1bfe20e06.webp": [1920, 1080], "Frame_78_19eeec6c6f.webp": [1920, 1331], "Frame_81_result_48ef37b74f.webp": [1600, 1158], "Frame_82_result_8805864269.webp": [1600, 1158], "Frame_pp_e2521d8e5c.webp": [1080, 1350], "Herbert_font_specimen_2b45048348.webp": [1600, 1178], "July_font_design_31b0b0a919.webp": [1600, 823], "July_type_design_13a6a86a72.webp": [1600, 1178], "Light_in_the_Darkness_UI_11_b97a405a47.webp": [1920, 1080], "Marocco_18112fcea6.webp": [1000, 1357], "mn_21644460d6.webp": [1920, 1131], "mn_adv_1cd58c91c5.webp": [1920, 1127], "MN_Logo_5cfe018111.webp": [1920, 1080], "mn_one_50311c51dd.webp": [1080, 1350], "Mostra_10_24577749b7.webp": [1920, 1282], "Mostra_11_2bec3aa257.webp": [1920, 1458], "moto_corsa_ce5d0ef6f4.jpg": [1080, 1350], "musicisti_8035405a95.webp": [1920, 1178], "OD_result_e11bf9e2e6.webp": [1000, 1357], "packaging_aperto_e7df64452b.webp": [1800, 1060], "pack_75d2ce1b57.webp": [1920, 1080], "pack_full_5e805a8d8b.webp": [1920, 1440], "pack_multi_4b70d9ee58.jpg": [1080, 1350], "portachiavi_e344471acb.jpg": [1080, 1350], "poster1_7b049502fe.jpg": [1080, 1350], "poster2_e1334623b4.jpg": [1080, 1350], "poster_1_3612af27c4.webp": [1080, 1350], "poster_1_3bc3ff3b74.webp": [1080, 1350], "poster_1_af56083d78.webp": [1080, 1350], "poster_1_b198ef249f.webp": [1080, 1350], "poster_2_6de50feedc.webp": [1080, 1350], "poster_2_8b3c3d49f4.webp": [1080, 1350], "poster_2_af8f5ad055.webp": [1080, 1350], "poster_2_bcec9a0c3b.webp": [1080, 1350], "poster_2_bdbcd9e9f2.webp": [1080, 1350], "poster_3_23fdf5735c.webp": [1080, 1350], "poster_3_3ea01080e2.webp": [1080, 1350], "poster_3_7758b5e9d5.webp": [1080, 1350], "poster_3_b06b8a1261.webp": [1080, 1350], "poster_3_da19d2ca1c.webp": [1080, 1350], "poster_4836a26dfe.webp": [1080, 1350], "poster_4_322560d964.webp": [1080, 1350], "poster_4_3934359df7.webp": [1080, 1350], "poster_4_59b7651cab.webp": [1080, 1350], "poster_4_69be56b0a7.webp": [1080, 1350], "poster_5_2be8be1377.webp": [1080, 1350], "poster_5_351a08af60.webp": [1080, 1350], "poster_5_631561c9dc.webp": [1080, 1350], "poster_5_7c1e5e7b48.webp": [1080, 1350], "poster_6726025bab.webp": [1080, 1350], "poster_677e56cb0a.webp": [1080, 1350], "poster_93894b77f6.webp": [1080, 1350], "poster_a2a1f952a5.webp": [1080, 1350], "poster_a3a9bdc448.webp": [1080, 1350], "poster_busq_b2c76341e4.webp": [1080, 1350], "poster_musicista_47282b5a49.webp": [1080, 1350], "poster_stradale2_3050c4092b.jpg": [1920, 1171], "poster_stradale_1_0d069f9076.webp": [1920, 1171], "poster_stradale_1_3d2b503149.webp": [1920, 1403], "poster_stradale_1_f7f9b4912a.webp": [1200, 1200], "poster_stradale_2_23b539c877.webp": [1920, 1403], "poster_stradale_3_d9c9298423.webp": [1920, 1171], "poster_stradale_4_afc7f0cb75.webp": [1920, 1171], "poster_stradale_5_2b31760e00.webp": [1920, 1171], "poster_stradale_6d8e4fc8fa.webp": [1080, 1350], "poster_stradale_6_ab35375934.webp": [1920, 1171], "poster_stradale_7_067df93627.webp": [1920, 1171], "poster_stradale_84b629c0b4.webp": [1920, 1980], "poster_stradale_87f94d5c45.jpg": [1920, 1171], "poster_stradale_995c2ab5f9.webp": [1920, 1171], "poster_stradale_fb71d8ae52.webp": [1920, 1171], "premio_4b64c4b3f4.jpg": [1080, 1350], "sciarpa_ac146a6047.jpg": [1080, 1350], "scritta_3159c0e791.webp": [1400, 1287], "sedia_baea81b41a.webp": [1080, 1350], "segnlibro_48edaa60be.jpg": [1080, 1350], "signage_night_eef3901484.webp": [1920, 1266], "smm_8a7307117e.webp": [1920, 1298], "social_a982fabbb8.webp": [1920, 1594], "studio_0204fec9c0.jpg": [521, 617], "tap2_b9ac659e21.webp": [1486, 992], "targa_1b0ba61770.webp": [1080, 1350], "tessere_beb9013ece.webp": [1920, 1080], "typedesign_a_catania_2815f988ae.webp": [1600, 983], "Type_design_catania_f3b83d157d.webp": [1600, 1249]};
const studioItalian=[
  "Siamo uno studio di grafica e comunicazione con sede a Catania, attivo dal 2017. Lavoriamo con clienti in tutta la Sicilia e a livello nazionale e internazionale, dal branding al web design. Ma soprattutto siamo persone che non riescono a fare le cose \"come si sono sempre fatte\". Curiosi, affamati, ribelli: ci muove la voglia di costruire qualcosa che abbia senso, carattere, identità. Abbiamo fondato K95 per mettere insieme percorsi professionali diversi e creare una realtà capace di misurarsi nel design a ogni scala. L'innovazione per noi è metodo. La sperimentazione è disciplina. E ogni progetto è un pezzo della storia che stiamo scrivendo.",
  "Per noi il design è totale: forma e funzione non sono due cose separate. L’estetica è un atto di responsabilità, perché influenza il modo in cui viviamo lo spazio, la città e il digitale. Progettiamo mettendo al centro le persone: emozioni, gesti, percorsi, attenzione. Vogliamo che usare un servizio, fisico o digitale, diventi un’esperienza più semplice, più umana, più memorabile. E poi il confronto: ci interessa davvero capire cosa fai, come lo fai, cosa vuoi cambiare. Lavoriamo fianco a fianco con i clienti per costruire soluzioni che non siano solo “belle idee”, ma strumenti concreti di crescita.",
  "Per noi il branding non è solo progettare un logo: è costruire un sistema. La progettazione del marchio è solo l'inizio di un processo in cui studiamo posizionamento, pubblico, tono e contesto competitivo. Da lì sviluppiamo un'identità visiva coerente e scalabile, capace di dare riconoscibilità, fiducia e crescita al brand nel tempo.",
  "Il packaging è il punto in cui il brand diventa reale: si tocca, si conserva, si sceglie. Progettiamo packaging che funzionano sullo scaffale e online, con cura maniacale per gerarchie, materiali, finiture e resa tipografica. Pensiamo alla struttura come a un racconto: informare, sedurre, distinguere, senza perdere chiarezza e coerenza di marca.",
  "Progettiamo identità visive per eventi di ogni natura: un linguaggio capace di vivere su manifesti, social, badge, segnaletica e allestimenti. Negli anni abbiamo firmato progetti per mostre, presentazioni, nightlife, manifestazioni sportive ed eventi solidali, anche a Catania e in Sicilia: sistemi visivi flessibili, riconoscibili e pronti a reggere la complessità di un evento.",
  "Amiamo il digitale: progettiamo siti web e interfacce (UI/UX) partendo sempre dall'esperienza utente. Analizziamo obiettivi, target e flussi, poi costruiamo architetture e interfacce che semplificano l'uso e rendono il brand riconoscibile anche a schermo. La UX per noi è la fase in cui investiamo più energia: è lì che si decide se un prodotto funziona davvero.",
  "Siamo specializzati in editorial design e lavoriamo a stretto contatto con case editrici e realtà culturali. Impaginiamo libri, magazine e cataloghi per mostre o eventi, curando griglie, ritmo tipografico, leggibilità e qualità di stampa. Per noi l'editoria è disciplina: ogni pagina deve avere una struttura, un respiro, un motivo.",
  "Progettiamo e sviluppiamo caratteri tipografici su misura: negli ultimi anni abbiamo realizzato font come K95 Alphabet, Herbert, Max Huber Alphabet, Stelvio Grotesk e July 01, alcuni premiati a livello internazionale. La tipografia è centrale nel nostro approccio: è identità, tono, personalità e su misura diventa strumento di differenziazione.",
  "Portiamo il brand dentro i contenuti, senza farlo diventare \"rumore\". Progettiamo sistemi visivi per i social: format e template, linee guida e asset che mantengono coerenza nel tempo. Lavoriamo sul ritmo editoriale e sulla direzione creativa, così ogni post non è un pezzo isolato ma parte di un linguaggio.",
  "Le parole sono design. Scriviamo e strutturiamo messaggi che rendono un brand più chiaro, credibile e memorabile: dal naming al tono di voce, fino ai testi per web e campagne. Per noi copy e visual devono parlare la stessa lingua, altrimenti il progetto resta \"bello\" ma non funziona."
];


const app = document.querySelector('#app');
const header = document.querySelector('.site-header');
const overlay = document.querySelector('#overlay');
const menuButton = document.querySelector('.menu-button');
const cursor = document.querySelector('.custom-cursor');
const projectDialog = document.querySelector('#project-dialog');
const imageDialog = document.querySelector('#image-dialog');
const currentRoute = document.body.dataset.page;
const pages = {home:'index.html', works:'works.html', studio:'studio.html', contact:'contact.html'};
const locale = new URLSearchParams(location.search).get('lang') === 'it' ? 'it' : 'en';
const storageKey = 'k95-vanilla-cookie-choice';
function stored(store, key, fallback = null) {
  try { return window[store].getItem(key) ?? fallback; } catch { return fallback; }
}
function save(store,key,value) {
  try { window[store].setItem(key,value); } catch { /* 저장을 막아도 화면은 동작합니다. */ }
}
const state = {mode:stored('sessionStorage','k95-mode','rings'),view:stored('sessionStorage','k95-view','grid'),category:stored('sessionStorage','k95-category','All'),filters:false};
let previousFocus, dialogKind, disposeScene, currentProject;
let renderVersion = 0;
let leaving = false;
function pageLink(page,hash='',language=locale) {
  return pages[page] + (language === 'it' ? '?lang=it' : '') + hash;
}
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const projectLink=p=>pageLink('works','#project-'+p.slug);
const picture=(src,alt,classes='',eager=false)=>{
 const size=imageSizes[String(src).split('/').pop()];
 return `<img src="${esc(src)}" alt="${esc(alt)}" class="${classes}" ${size?`width="${size[0]}" height="${size[1]}"`:''} loading="${eager?'eager':'lazy'}" ${eager?'fetchpriority="high"':''} decoding="async">`;
};
const rolling=text=>`<span class="rolling-text" aria-label="${esc(text)}">${[...text].map((c,i)=>`<span class="rolling-char" aria-hidden="true" style="--i:${i}"><span>${c===' '?'&nbsp;':esc(c)}</span><span>${c===' '?'&nbsp;':esc(c)}</span></span>`).join('')}</span>`;
const navLinks=[['works.html','All Works'],['studio.html','Studio'],['contact.html','Contact']];

function footer(){return `<footer class="full-footer"><a class="footer-email" href="mailto:info@k95.it">${rolling('info@k95.it')}<span>↗</span></a><div class="footer-columns"><div><p>© 2026 / K95 is a brand of<br>Arti Grafiche Leonardi</p><p>VAT ID 05462590877</p></div><nav aria-label="Footer navigation"><a href="index.html">Home</a>${navLinks.map(([url,label])=>`<a href="${url}">${label}</a>`).join('')}<button data-action="cookie-preferences">Cookie preferences</button></nav><div><span class="eyebrow">Find us</span><a href="https://www.google.com/maps/search/?api=1&query=Via+Vittorio+Emanuele+II+140+Catania" target="_blank" rel="noreferrer">Via Vittorio Emanuele II, 140<br>Catania, Italia ↗</a></div><div><span class="eyebrow">Follow us</span><a href="https://www.instagram.com/k95studio/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.behance.net/K95" target="_blank" rel="noreferrer">Behance ↗</a><a href="https://shop.k95.it/" target="_blank" rel="noreferrer">Shop K95 ↗</a></div></div>${picture(logo,'K95','footer-logo')}</footer>`;}



function syncPage() {
  document.documentElement.lang = locale;
  // 실제 HTML 링크를 사용하므로 새로고침과 뒤로 가기는 브라우저가 처리합니다.
  for(const a of document.querySelectorAll('a[href]')) {
    if(a.origin!==location.origin || a.closest('.language')) continue;
    const key = Object.keys(pages).find(p=>a.pathname.endsWith('/'+pages[p]));
    if(key) a.setAttribute('href',pageLink(key,a.hash));
  }
  for(const a of document.querySelectorAll('.language a')) {
    const other=locale==='it'?'en':'it';
    a.setAttribute('href',pageLink(currentRoute,location.hash,other));
    a.lang=other; a.textContent=other.toUpperCase();
    a.setAttribute('aria-label',other==='it'?'Italiano':'English');
    a.parentElement.lastElementChild.textContent=locale.toUpperCase();
  }
  for(const a of header.querySelectorAll('.desktop-nav > a')) {
    const file=a.pathname.split('/').pop();
    const label=file==='works.html'?(locale==='it'?'Tutti i progetti':'All Works'):file==='contact.html'?(locale==='it'?'Contatti':'Contact'):'Studio';
    a.innerHTML=rolling(label);
    a.classList.toggle('active', file===pages[currentRoute]);
    if(file===pages[currentRoute])a.setAttribute('aria-current','page');
  }
   if(locale==='it'){
 if(currentRoute==='studio'){const copy=app.querySelector('.studio-copy');if(copy)copy.innerHTML='<p>'+esc(studioItalian[0])+'</p>';const feature=app.querySelector('.studio-feature p');if(feature)feature.textContent=studioItalian[1];app.querySelectorAll('.service p').forEach((p,i)=>{if(studioItalian[i+2])p.textContent=studioItalian[i+2];});const h=app.querySelector('.studio-feature h2');if(h)h.textContent='Come nel nostro studio prepariamo il design';}
 if(currentRoute==='contact'){const p=app.querySelector('.contact-detail p');if(p)p.textContent='Contatta Studio K95 per progetti di identità visiva, design digitale e sviluppo web.';}
 const words={'All Works':'Tutti i progetti','Contact':'Contatti','SCROLL TO EXPLORE':'SCORRI PER ESPLORARE','Next project':'Progetto successivo','All works':'Tutti i progetti','Grid':'Griglia','List':'Elenco','Services':'Servizi','Our attitude':'Il nostro approccio','Find us':'Dove siamo','Follow us':'Seguici','Home':'Home','Type Design':'Design tipografico','Web Design':'Design web','Editorial':'Editoriale','All':'Tutti','Cookie preferences':'Preferenze cookie','Based in Catania / Sicily':'A Catania / Sicilia','Since 2017':'Dal 2017','We don’t just design':'Non progettiamo soltanto','We define attitudes':'Definiamo attitudini','Let’s make something meaningful':'Creiamo qualcosa di significativo','Contact K95 Studio':'Contatta Studio K95'};
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement?.closest('script,style,.desktop-nav')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let n;while(n=walker.nextNode()){const t=n.textContent.trim();if(/^•\s+/.test(t)){const label=t.replace(/^•\s+/,'');if(words[label])n.textContent='• \u00a0'+words[label];}if(words[t])n.textContent=n.textContent.replace(t,words[t]);}
 }

}
function closeDialog(restore=true){
  overlay.innerHTML='';overlay.hidden=true;dialogKind=null;
  app.inert=false;header.inert=false;document.body.style.overflow='';
  menuButton.setAttribute('aria-expanded','false');
  if(restore&&previousFocus?.isConnected)previousFocus.focus();
}
function showDialog(kind){
  if(!dialogKind)previousFocus=document.activeElement;
  dialogKind=kind;overlay.hidden=false;app.inert=true;header.inert=true;document.body.style.overflow='hidden';
  if(kind==='menu'){
    menuButton.setAttribute('aria-expanded','true');
    overlay.innerHTML=`<div class="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation"><button class="menu-close glass" data-action="close-dialog">× CLOSE</button><nav>${navLinks.map(([url,label])=>`<a href="${url}">${label}</a>`).join('')}</nav><div class="language"><a href="${pageLink(currentRoute,'',locale==='it'?'en':'it')}" lang="${locale==='it'?'en':'it'}">IT</a><span>/</span><span>EN</span></div><a class="mobile-email" href="mailto:info@k95.it">info@k95.it ↗</a></div>`;
  }else{
    const manage=kind==='preferences';
    overlay.innerHTML=`<div class="cookie-backdrop"><section class="cookie-dialog glass" role="dialog" aria-modal="true" aria-labelledby="cookie-title"><button class="cookie-close" aria-label="Close cookie notice" data-choice="necessary">×</button><h2 id="cookie-title">${manage?'Cookie preferences':'Cookies'}</h2><p>This local preview uses necessary browser storage to remember your cookie preference. No analytics or tracking scripts are loaded.</p><a href="#privacy" data-action="privacy">Cookie & Privacy</a>${manage?'<div class="cookie-necessary"><span>Necessary storage</span><strong>Always active</strong></div>':''}<div class="cookie-actions"><button data-choice="accepted">${manage?'Save preferences':'Accept'}</button><button data-choice="necessary">Reject optional cookies</button>${manage?'':'<button data-action="cookie-preferences">Manage preferences</button>'}</div></section></div>`;
  }
  syncPage();overlay.querySelector('button,a')?.focus();
}
function saveChoice(choice){try{localStorage.setItem('k95-vanilla-cookie-choice',choice);}catch{/* Optional storage may be disabled. */}closeDialog();}

const privacyMarkup="<div class=\"privacy-page\" tabindex=\"-1\"><h1>Cookie & Privacy</h1><p>This is a local reconstruction of the K95 website for design study. This preview does not load analytics, advertising, or third-party tracking scripts.</p><h2>Necessary browser storage</h2><p>The key <code>k95-vanilla-cookie-choice</code> in local storage remembers your cookie selection. It contains no personal information. Use Cookie preferences in the footer to change your selection.</p><h2>External destinations</h2><p>Email, social, maps, shop, and Italian-language links open external services. Those services have their own privacy policies. No form data is collected here.</p><h2>Original website</h2><p>Visit <a href=\"https://k95.it/en/privacy\">K95’s official Cookie & Privacy page ↗</a> for the original policy. Artwork, branding, typography and source copy remain the property of their respective owners.</p></div>";
function showPrivacy() {
  if(!dialogKind) previousFocus=document.activeElement;
  dialogKind='privacy';
  overlay.hidden=false;
  app.inert=header.inert=true;
  document.body.style.overflow='hidden';
  overlay.innerHTML='<section class="privacy-overlay" role="dialog" aria-modal="true" aria-label="Cookie & Privacy"><button class="glass" data-action="close-dialog">× CLOSE</button>'+privacyMarkup+'</section>';
  overlay.querySelector('button').focus();
}

// 작품 목록의 내용만 다시 그립니다. 소개·연락처 HTML은 그대로 둡니다.
function works(){
  const visible=projects.filter(p=>state.category==='All'||p.categories.includes(state.category));
  document.querySelector("#main").outerHTML=`<main id="main" class="works-page" tabindex="-1"><h1 class="sr-only">All works — Studio K95</h1><div class="works-view-switch glass" role="group" aria-label="View mode"><span class="switch-pill ${state.view==='list'?'switch-right':''}"></span><button data-view="grid" aria-pressed="${state.view==='grid'}">Grid</button><button data-view="list" aria-pressed="${state.view==='list'}">List</button></div><p class="sr-only" role="status">${visible.length} projects. ${esc(state.category)}.</p><div class="${state.view==='grid'?'works-grid':'works-list'}">${visible.map(p=>`<a href="${projectLink(p)}" class="${state.view==='grid'?'work-card':'work-row'}">${state.view==='grid'?`<div class="work-image">${picture(p.image,p.title)}</div><div class="work-meta"><span>${esc(p.title)}</span><span>↗</span></div>`:`<small>${p.number}</small><span>${esc(p.title)}</span><div class="list-preview">${picture(p.image,'')}</div>`}</a>`).join('')}</div><div class="filter-dock">${state.filters?`<div id="category-filters" class="filter-panel glass" role="group" aria-label="Filter by discipline"><button class="filter-close" data-action="toggle-filters" aria-label="Close filters">×</button>${categories.map(c=>`<button data-category="${esc(c)}" aria-pressed="${state.category===c}"><span>${esc(c)}</span><span>(${c==='All'?projects.length:projects.filter(p=>p.categories.includes(c)).length})</span></button>`).join('')}</div>`:''}<button class="filter-toggle glass" data-action="toggle-filters" aria-expanded="${state.filters}" ${state.filters?'aria-controls="category-filters"':''}>• &nbsp;${esc(state.category)} <sup>(${visible.length})</sup></button></div></main>`;
}

function refreshWorks() {
  works();
  app.querySelectorAll('.work-card').forEach((card,i)=>card.style.setProperty('--col',i%4));
  syncPage();
}
function project(slug){
 const index=projects.findIndex(p=>p.slug===slug);if(index<0)return;
 const p=projects[index],next=projects[(index+1)%projects.length],detail=projectDetails.find(d=>d.slug===slug);
 const gallery=detail?.gallery||p.gallery;
 const description=locale==='it'?detail?.descriptionIt||p.description:p.description;
 const paragraphs=locale==='en'?(detail?.paragraphs||[]).filter(t=>t!==description):[];
 projectDialog.innerHTML=`<div class="project-page"><div class="project-topline"><button type="button" class="glass" data-close-project>× ${locale==='it'?'CHIUDI':'CLOSE'}</button><span>${p.number} / ${projects.length}</span></div><h2 id="project-heading" class="project-heading">${esc(p.title)}</h2><div class="project-description"><div><span class="eyebrow">${esc(p.categories.join(' / '))}</span><span class="eyebrow">Studio K95 — Catania, Italy</span></div><div><p>${esc(description)}</p>${paragraphs.map(t=>'<p class="project-body-copy">'+esc(t)+'</p>').join('')}</div></div>${picture(p.image,p.title,'project-cover',true)}<div class="project-gallery">${gallery.slice(1).map((src,i)=>`<figure class="project-figure ${((imageSizes[src.split('/').pop()]||[1,1])[0]/(imageSizes[src.split('/').pop()]||[1,1])[1])>1.3?'is-wide':''}"><button class="zoom-image" data-image="${esc(src)}" data-title="${esc(p.title)}" aria-label="${locale==='it'?'Ingrandisci immagine':'Enlarge image'} ${i+2}">${picture(src,p.title+' — '+(i+2))}<span class="zoom-cue" aria-hidden="true">↗</span></button></figure>`).join('')}</div><a href="${projectLink(next)}" class="next-project"><div><span class="eyebrow">Next project</span><strong>${esc(next.title)}</strong></div><span>↗</span></a></div>`;
 if(!projectDialog.open)projectDialog.showModal();
 document.body.classList.add("project-open");
 projectDialog.scrollTop=0;
}

function projectFromAddress() {
  if(!projectDialog) return;
  const slug=location.hash.startsWith('#project-') ? location.hash.slice(9) : '';
  if(projects.some(p=>p.slug===slug)) {
    currentProject=slug;
    project(slug);
  } else if(projectDialog.open) projectDialog.close();
}
function showImage(src,title) {
  const image=imageDialog.querySelector('img');
  image.src=src;
  image.alt=title;
  imageDialog.showModal();
}
if(projectDialog) {
  projectDialog.addEventListener('close',()=>{
    document.body.classList.remove('project-open');
    if(location.hash.startsWith('#project-')) history.replaceState(history.state,'',location.pathname+location.search);
    currentProject=null;
  });
  imageDialog.addEventListener('close',()=>imageDialog.querySelector('img').removeAttribute('src'));
  window.addEventListener('hashchange',projectFromAddress);
}

document.addEventListener('click',event=>{
  const element=event.target.closest('a,button');
  if(!element)return;
  if(element.matches('[data-close-project]')) { projectDialog.close(); return; }
  if(element.matches('[data-close-image]')) { imageDialog.close(); return; }
  if(element.dataset.image && imageDialog) { showImage(element.dataset.image,element.dataset.title); return; }
  if(element.matches('[data-mode]')) {
    state.mode=element.dataset.mode;
    save('sessionStorage','k95-mode',state.mode);
    document.querySelector('.switch-pill').classList.toggle('switch-right',state.mode==='spiral');
    document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===state.mode)));
  } else if(element.matches('[data-view]')) {
    state.view=element.dataset.view;
    save('sessionStorage','k95-view',state.view);
    refreshWorks();
    app.querySelector('[data-view="'+state.view+'"]')?.focus({preventScroll:true});
  } else if(element.matches('[data-category]')) {
    state.category=element.dataset.category;
    state.filters=false;
    save('sessionStorage','k95-category',state.category);
    refreshWorks();
    app.querySelector('.filter-toggle')?.focus({preventScroll:true});
  } else if(element.dataset.action==='toggle-filters') {
    state.filters=!state.filters;
    refreshWorks();
    app.querySelector(state.filters?'.filter-close':'.filter-toggle')?.focus({preventScroll:true});
  } else if(element.dataset.action==='menu') showDialog('menu');
  else if(element.dataset.action==='close-dialog') closeDialog();
  else if(element.dataset.action==='cookie-preferences') showDialog('preferences');
  else if(element.dataset.action==='privacy'){event.preventDefault();showPrivacy();}
  else if(element.dataset.choice)saveChoice(element.dataset.choice);
  else if(element.dataset.scroll)document.getElementById(element.dataset.scroll)?.scrollIntoView();
  else if(projectDialog && element.tagName==='A' && element.hash.startsWith('#project-') &&
      element.pathname===location.pathname && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button===0) {
    event.preventDefault();
    if(location.hash!==element.hash) history.replaceState(history.state,'',element.href);
    projectFromAddress();
  } else if(element.tagName==='A' && element.origin===location.origin &&
      Object.values(pages).includes(element.pathname.split('/').pop()) &&
      (element.pathname!==location.pathname || element.search!==location.search) &&
      !element.target && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button===0 &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    event.preventDefault();
    if(leaving)return;
    leaving=true;
    const animation=app.animate([{opacity:1,filter:'none'},{opacity:0,filter:'blur(8px)'}],{duration:180,fill:'forwards'});
    animation.finished.catch(()=>{}).then(()=>{animation.cancel();location.href=element.href;});
  }
});
document.addEventListener('pointerdown',event=>{
  if(state.filters && !event.target.closest('.filter-dock')){
    state.filters=false;
    app.querySelector('.filter-panel')?.remove();
    const toggle=app.querySelector('.filter-toggle');
    toggle?.setAttribute('aria-expanded','false');
    toggle?.removeAttribute('aria-controls');
  }
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
    if(dialogKind){event.preventDefault();closeDialog();}
    else if(state.filters && !projectDialog?.open){state.filters=false;refreshWorks();app.querySelector('.filter-toggle')?.focus();}
  }
  if(event.key==='Tab' && dialogKind){
    const items=overlay.querySelectorAll('button,a[href]');
    const first=items[0],last=items[items.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
});
document.addEventListener('pointermove',event=>{
  cursor.style.transform='translate3d('+event.clientX+'px,'+event.clientY+'px,0)';
  cursor.classList.toggle('cursor-hover',Boolean(event.target.closest('a,button,summary')));
},{passive:true});

// 이 아래는 홈의 Three.js 장면입니다. 라이브러리는 홈에서만 불러옵니다.
function createGallery(container, { state, onFailure, onSelect, navigate, onReady = () => {}, libraries }) {
    const {THREE, GLTFLoader, RoomEnvironment} = libraries;
    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    }
    catch {
        onFailure();
        return;
    }
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reducedQuery.matches;
    const setReduced = () => { reduced = reducedQuery.matches; };
    reducedQuery.addEventListener("change", setReduced);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x1500e1, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute("aria-hidden", "true");
    container.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 80);
    camera.position.z = 11;
    const gallery = new THREE.Group();
    scene.add(gallery);
    const loading = new THREE.LoadingManager();
    let announced = false;
    loading.onLoad = () => { if(!disposed && !announced){announced=true;onReady();} };
    const loader = new THREE.TextureLoader(loading);
    const planes = [];
    const textures = [];
    let disposed = false;
    const vertex = `uniform float uTime;uniform float uBend;varying vec2 vUv;void main(){vUv=uv;vec3 p=position;p.z+=sin(uv.y*3.14159+uTime*.65)*.055*uBend;p.z-=(p.x*p.x)*.1*uBend;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
    const fragment = `uniform sampler2D uTexture;uniform float uHover;varying vec2 vUv;void main(){vec4 color=texture2D(uTexture,vUv);color.rgb*=1.+uHover*.12;gl_FragColor=color;\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`;
    const selection = projects.slice(0, 11).concat(projects[15]);
    selection.forEach((project, i) => {
        const texture = loader.load(project.image, loaded => {
            if (disposed) {
                loaded.dispose();
                return;
            }
            loaded.colorSpace = THREE.SRGBColorSpace;
            loaded.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
        });
        texture.colorSpace = THREE.SRGBColorSpace;
        textures.push(texture);
        const material = new THREE.ShaderMaterial({ uniforms: { uTexture: { value: texture }, uTime: { value: 0 }, uBend: { value: reduced ? 0 : 1 }, uHover: { value: 0 } }, vertexShader: vertex, fragmentShader: fragment, side: THREE.DoubleSide });
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.4, 18, 24), material);
        mesh.userData.projectIndex = projects.indexOf(project);
        mesh.userData.entryDelay = i * .045;
        gallery.add(mesh);
        planes.push(mesh);
    });
    // Curved grid gives the gallery a continuous spatial backdrop.
    const gridPoints = [];
    for (let x = -22; x <= 22; x += 1.1)
        for (let y = -18; y < 18; y += .5) {
            gridPoints.push(new THREE.Vector3(x, y, -7 + (x * x) * .012), new THREE.Vector3(x, y + .5, -7 + (x * x) * .012));
        }
    for (let y = -18; y <= 18; y += 1.1)
        for (let x = -22; x < 22; x += .5) {
            gridPoints.push(new THREE.Vector3(x, y, -7 + (x * x) * .012), new THREE.Vector3(x + .5, y, -7 + ((x + .5) ** 2) * .012));
        }
    const grid = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(gridPoints), new THREE.LineBasicMaterial({ color: 0x07006f, transparent: true, opacity: .36 }));
    scene.add(grid);
    const emblem = new THREE.Group();
    scene.add(emblem);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, .04);
    scene.environment = environment.texture;
    room.dispose();
    pmrem.dispose();
    scene.add(new THREE.AmbientLight(0xffffff, 1.6));
    const light = new THREE.DirectionalLight(0xffffff, 5);
    light.position.set(2, 5, 8);
    scene.add(light);
    const metal = new THREE.MeshPhysicalMaterial({ color: 0xe4e8ee, metalness: 1, roughness: .19, clearcoat: 1, envMapIntensity: 2.2 });
    const logoGeometries = [];
    new GLTFLoader(loading).load('./assets/rosa.glb', gltf => {
        if(disposed){gltf.scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();const materials=Array.isArray(o.material)?o.material:[o.material];materials.forEach(m=>m.dispose());}});return;}
        const model = gltf.scene;
        const bounds = new THREE.Box3().setFromObject(model);
        const size = bounds.getSize(new THREE.Vector3());
        const center = bounds.getCenter(new THREE.Vector3());
        model.position.copy(center).multiplyScalar(-1);
        model.traverse(o=>{if(o.isMesh){logoGeometries.push(o.geometry);const old=Array.isArray(o.material)?o.material:[o.material];old.forEach(m=>m.dispose());o.material=metal;}});
        const normalized = new THREE.Group(); normalized.add(model);
        normalized.scale.setScalar(3.3/Math.max(size.x,size.y,size.z));
        emblem.add(normalized);
    },undefined,()=>{onReady();});
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(4, 4);
    const parallax = new THREE.Vector2();
    let frame = 0, rotation = .12, desiredRotation = .12, layout = 0, dragging = false, downX = 0, downY = 0, moved = false, hovered = null, lastTime = 0, visible = true;
    const last = new THREE.Vector2();
    const scaleTarget = new THREE.Vector3();
    let mobile = false; let startTime = null;
    function pick(){scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);raycaster.setFromCamera(pointer,camera);return raycaster.intersectObjects(planes,false)[0] ?? null;}
    function updatePointer(e) {
        const bounds = container.getBoundingClientRect();
        pointer.set(((e.clientX - bounds.left) / bounds.width) * 2 - 1, -((e.clientY - bounds.top) / bounds.height) * 2 + 1);
        parallax.set(pointer.x, pointer.y);
    }
    function move(e) {
        updatePointer(e);
        if (dragging) {
            desiredRotation += ((e.clientX - last.x) + (e.clientY - last.y) * .65) * .004;
            moved ||= Math.hypot(e.clientX - downX, e.clientY - downY) > 7;
            last.set(e.clientX, e.clientY);
        }
    }
    function down(e) { dragging = true; moved = false; downX = e.clientX; downY = e.clientY; last.set(e.clientX, e.clientY); container.setPointerCapture(e.pointerId); updatePointer(e); }
    function up(e) {
        dragging = false;
        if (container.hasPointerCapture(e.pointerId))
            container.releasePointerCapture(e.pointerId);
        if(e.type !== "pointercancel" && !moved && e.isPrimary !== false){
            updatePointer(e); const hit=pick();
            if(hit){const index=hit.object.userData.projectIndex;container.classList.add("is-opening");navigate(`/en/projects/${projects[index].slug}/`);}
        }
    }
    function leave() { if (!dragging) {
        pointer.set(4, 4);
        parallax.set(0, 0);
    } }
    function wheel(e) { e.preventDefault(); desiredRotation += Math.max(-120, Math.min(120, e.deltaY + e.deltaX)) * .0025; }
    function key(e) { if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        desiredRotation += .32;
    } if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        desiredRotation -= .32;
    } }
    function resize() { const w = container.clientWidth, h = container.clientHeight; renderer.setSize(w, h); camera.aspect = w / h; mobile = w <= 768; camera.fov = mobile ? 58 : 47; camera.position.z = mobile ? 8.8 : 10.2; camera.updateProjectionMatrix(); }
    function visibility() { visible = !document.hidden; }
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();
    container.addEventListener("pointermove", move);
    container.addEventListener("pointerdown", down);
    container.addEventListener("pointerup", up);
    container.addEventListener("pointercancel", up);
    container.addEventListener("pointerleave", leave);
    container.addEventListener("wheel", wheel, { passive: false });
    container.addEventListener("keydown", key);
    document.addEventListener("visibilitychange", visibility);
    function animate(time) {
        frame = requestAnimationFrame(animate);
        const delta = Math.min((time - lastTime) / 1000, .04);
        lastTime = time;
        if (!visible)
            return;
        if (!reduced && !dragging)
            desiredRotation += delta * .025;
        rotation = THREE.MathUtils.damp(rotation, desiredRotation, 7, delta);
        layout = THREE.MathUtils.damp(layout, state.mode === "spiral" ? 1 : 0, reduced ? 100 : 4, delta);
        if(startTime===null)startTime=time;
        const elapsed=(time-startTime)/1000;
        planes.forEach((mesh, i) => {
            const ring = Math.floor(i / 4), col = i % 4;
            const angle = col / 4 * Math.PI * 2 + rotation + ring * .59;
            const x = Math.sin(angle) * (mobile ? 4.1 : 5.9), y = (ring - 1) * 3.6, z = Math.cos(angle) * 3.1 - 1.6;
            const spiralAngle = i * 1.22 + rotation;
            const sx = Math.sin(spiralAngle) * (mobile ? 4.6 : 5.6), sy = (i - 5.5) * 1.12, sz = Math.cos(spiralAngle) * 2.8 - 1.8;
            mesh.position.set(THREE.MathUtils.lerp(x, sx, layout), THREE.MathUtils.lerp(y, sy, layout), THREE.MathUtils.lerp(z, sz, layout));
            mesh.rotation.y = THREE.MathUtils.lerp(Math.sin(angle) * -.28, Math.sin(spiralAngle) * -.34, layout);
            mesh.rotation.z = reduced ? 0 : Math.sin(time * .00025 + i) * .035;
            const reveal = reduced ? 1 : THREE.MathUtils.smoothstep(elapsed-mesh.userData.entryDelay,0,1.2);
            const scale = (hovered === mesh.userData.projectIndex ? 1.05 : 1) * (.72 + .28*reveal);
            scaleTarget.setScalar(scale);mesh.scale.lerp(scaleTarget,1-Math.exp(-delta*9));
            mesh.position.y += (1-reveal)*1.2;
            mesh.material.uniforms.uTime.value = time * .001 + i;
            mesh.material.uniforms.uBend.value = reduced ? 0 : 1;
            mesh.material.uniforms.uHover.value = THREE.MathUtils.damp(mesh.material.uniforms.uHover.value, hovered === mesh.userData.projectIndex ? 1 : 0, 8, delta);
        });
        emblem.rotation.set(.12 + (reduced ? 0 : Math.sin(time * .00018) * .12), reduced ? -.45 : -.45 + time * .00013, -.2);
        emblem.position.z = -.1;
        emblem.position.y = Math.sin(time * .0005) * .12 * (reduced ? 0 : 1);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, reduced ? 0 : parallax.x * .3, 3, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, reduced ? 0 : parallax.y * .2, 3, delta);
        camera.lookAt(0, 0, -1);
        raycaster.setFromCamera(pointer, camera);
        const hit = pick();
        const next = hit ? hit.object.userData.projectIndex : null;
        if (next !== hovered) {
            hovered = next;
            onSelect(next);
            container.style.cursor = next !== null ? "pointer" : dragging ? "grabbing" : "grab";
        }
        renderer.render(scene, camera);
        if(!announced && elapsed>6){announced=true;onReady();}
    }
    frame = requestAnimationFrame(animate);
    function contextLost(e) { e.preventDefault(); cleanup(); onFailure(); }
    renderer.domElement.addEventListener("webglcontextlost", contextLost);
    function cleanup() {
        if(disposed)return;
        disposed = true;
        cancelAnimationFrame(frame);
        observer.disconnect();
        reducedQuery.removeEventListener("change", setReduced);
        document.removeEventListener("visibilitychange", visibility);
        container.removeEventListener("pointermove", move);
        container.removeEventListener("pointerdown", down);
        container.removeEventListener("pointerup", up);
        container.removeEventListener("pointercancel", up);
        container.removeEventListener("pointerleave", leave);
        container.removeEventListener("wheel", wheel);
        container.removeEventListener("keydown", key);
        renderer.domElement.removeEventListener("webglcontextlost", contextLost);
        planes.forEach(m => { m.geometry.dispose(); m.material.dispose(); });
        textures.forEach(t => t.dispose());
        logoGeometries.forEach(g => g.dispose());
        metal.dispose();
        environment.dispose();
        grid.geometry.dispose();
        grid.material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
    }
    return cleanup;
}
function go(url) {
  const slug=url.split('/').filter(Boolean).pop();
  location.href=pageLink('works','#project-'+slug);
}
async function home(version) {
  document.body.classList.remove('gallery-ready');
  const sceneElement=app.querySelector('.gallery-scene');
  const caption=app.querySelector('.scene-caption');
  const fallback=()=>{sceneElement.innerHTML=`<div class="scene-fallback">${projects.slice(0,12).map(p=>`<a href="${projectLink(p)}">${picture(p.image,p.title)}</a>`).join('')}</div>`;sceneElement.style.overflow='auto';};
  try{
    const [THREE,{GLTFLoader},{RoomEnvironment}]=await Promise.all([import('three'),import('./assets/three/loaders/GLTFLoader.js'),import('./assets/three/RoomEnvironment.js')]);
    if(version!==renderVersion)return;
    sceneElement.innerHTML='';
    disposeScene=createGallery(sceneElement,{state,libraries:{THREE,GLTFLoader,RoomEnvironment},onFailure:()=>{document.body.classList.add("gallery-ready");fallback();},navigate:go,onReady:()=>document.body.classList.add("gallery-ready"),onSelect:index=>{
      if(index===null){caption.innerHTML='<span>SCROLL TO EXPLORE <span class="down-arrow">↓</span></span>';return;}
      const p=projects[index];caption.innerHTML=`<a href="${projectLink(p)}"><span>↗</span><span>${esc(p.title)}<small>${esc(p.categories.join(', '))}</small></span></a>`;
    }})||null;
  }catch(error){console.error('Gallery initialization failed:',error);if(version===renderVersion){document.body.classList.add('gallery-ready');fallback();}}
}


if(currentRoute==='works')refreshWorks();
syncPage();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  app.querySelector('main')?.animate([{opacity:0,filter:'blur(7px)'},{opacity:1,filter:'none'}],{duration:550,easing:'ease-out'});
}
if(currentRoute==='home'){
  document.querySelector('.switch-pill').classList.toggle('switch-right',state.mode==='spiral');
  document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===state.mode)));
  home(++renderVersion);
}
if(projectDialog && location.hash.startsWith('#project-'))projectFromAddress();
else if(!stored('localStorage',storageKey))showDialog('cookies');
window.addEventListener('pagehide',event=>{
  if(!event.persisted){renderVersion++;disposeScene?.();}
});
window.addEventListener('pageshow',()=>{leaving=false;});
