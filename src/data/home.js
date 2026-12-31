// Homepage links and media; the text for each `id` is in src/messages/*.json.
// Content copied from https://kknag.com/ (captured 22 Dec 2026).
const SITE = "https://kknag.com";
const UPLOADS = `${SITE}/wp-content/uploads`;

export const hero = {
  title: "#KKraftingPolymerPossibilities",
  // Videos are streamed from the original site (48 MB / 34 MB / 9 MB files).
  video: `${UPLOADS}/2024/10/Web-Banner-video_03.mp4`,
  stats: [
    { value: 60, suffix: "+", id: "years" },
    { value: 1250, suffix: "+", id: "customers" },
    { value: 15, suffix: "+", id: "industries" },
  ],
};

export const welcome = {
  href: `${SITE}/company-overview/`,
  image: "/images/home/welcome-banner.webp",
  mobileImage: "/images/home/welcome-banner-1024.webp",
};

export const accreditations = [
  { src: "/images/home/accreditations/iaft.png", alt: "iaft" },
  { src: "/images/home/accreditations/iso9001.png", alt: "ISO 9001 Accredition" },
  { src: "/images/home/accreditations/iso14001.png", alt: "iso14001" },
  { src: "/images/home/accreditations/iso27001.png", alt: "ISO27001 Accredition" },
  { src: "/images/home/accreditations/iso45001.png", alt: "ISO45001" },
  {
    src: "/images/home/accreditations/tisax.png",
    alt: "tisax",
    href: `${UPLOADS}/2025/07/Tisax-Certificate.pdf`,
  },
];

export const businessLines = {
  items: [
    {
      id: "epp",
      image: "/images/home/business/Expanded-Polypropylene-EPP-1.webp",
      href: `${SITE}/epp-expanded-polypropylene/`,
    },
    {
      id: "eps",
      image: "/images/home/business/Frame-269.webp",
      href: `${SITE}/eps-expanded-polystyrene/`,
    },
    {
      id: "rotomould",
      image: "/images/home/business/Group-1000002992.webp",
      mobileImage: "/images/home/business/Rotomould-3.webp",
      href: `${SITE}/rotational-moulding/`,
    },
  ],
};

const industry = (id) => ({
  id,
  icon: `/icons/industries/${id}.webp`,
  image: `/images/home/industries/${id}.webp`,
});

export const industries = {
  href: `${SITE}/contact-us/`,
  items: [
    industry("acoustics"),
    industry("agriculture"),
    industry("automotive"),
    industry("defence"),
    industry("drone"),
    industry("earth-moving"),
    industry("marine"),
    industry("pharmaceuticals"),
    industry("sanitation"),
    industry("solar"),
    industry("telecommunications"),
    industry("water-treatment"),
  ],
};

export const services = {
  video: `${UPLOADS}/2024/10/KK-Nag_-desktop-1903x957-1.mp4`,
  mobileVideo: `${UPLOADS}/2024/10/KK_Nagmobile-414x613-1.mp4`,
  items: [
    {
      id: "endToEnd",
      number: "01",
      href: `${SITE}/end-to-end-solutions/`,
    },
    {
      id: "valueEngineering",
      number: "02",
      href: `${SITE}/value-engineering/`,
    },
    {
      id: "assembly",
      number: "03",
      href: `${SITE}/assembly-services/`,
    },
  ],
};

const T = "/images/home/testimonials";

export const testimonials = {
  href: `${SITE}/case-studies/`,
  // Person names stay as written; an entry without one is credited to "Company Representative".
  items: [
    {
      id: "kamble",
      hasFull: true,
      name: "Swapnil Kamble",
      logo: { src: `${T}/image-314.svg`, alt: "Daily Dump Icon" },
    },
    {
      id: "khan",
      name: "Abdul Rasheed Khan",
      logo: { src: `${T}/Mask-group.svg`, alt: "Daily Dump Icon" },
    },
    {
      id: "mali",
      hasFull: true,
      name: "Dilip Mali",
      logo: { src: `${T}/Mask-group1.svg`, alt: "Om Agro India Logo" },
    },
    {
      id: "jain",
      name: "S Nitin Jain",
      logo: { src: `${T}/Group-241-2.webp`, alt: "Competition Team Technology (India) Private Limited logo" },
    },
    {
      id: "rajesh",
      name: "Rajesh T",
      logo: { src: `${T}/Group-280-1.webp`, alt: "CTTI logo" },
    },
    {
      id: "ifb",
      logo: { src: `${T}/Group-281-1.webp`, alt: "IFB Logo" },
    },
    {
      id: "nishanth",
      name: "Nishanth B Chandrashekar",
      logo: { src: `${T}/Group-243-2.webp`, alt: "Toyota logo" },
    },
  ],
};

export const affiliations = [
  { src: "/images/home/affiliations/Frame-6-1.png", alt: "ACMA" },
  { src: "/images/home/affiliations/Frame-3-1-1.png", alt: "AIPMA" },
  { src: "/images/home/affiliations/Frame-7.png", alt: "cii" },
  { src: "/images/home/affiliations/Frame-4-1-1.png", alt: "Plexconcil Logo" },
  { src: "/images/home/affiliations/Frame-9.png", alt: "stor" },
  { src: "/images/home/affiliations/Frame-8.png", alt: "mccia" },
];

export const sustainability = {
  links: [
    { key: "leanGreen", href: `${SITE}/lean-and-green` },
    { key: "recycole", href: `${SITE}/recycole` },
  ],
  features: [
    {
      id: "recyclable",
      icon: "/images/home/sustainability/recyclable.webp",
      iconWidth: 40,
      iconHeight: 40,
    },
    {
      id: "opex",
      icon: "/images/home/sustainability/kopex-logo-white.webp",
      iconWidth: 123,
      iconHeight: 40,
    },
  ],
};
