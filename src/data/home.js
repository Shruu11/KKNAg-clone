// Homepage content, copied from https://kknag.com/ (captured 22 Dec 2026).
const SITE = "https://kknag.com";
const UPLOADS = `${SITE}/wp-content/uploads`;

export const hero = {
  title: "#KKraftingPolymerPossibilities",
  // Videos are streamed from the original site (48 MB / 34 MB / 9 MB files).
  video: `${UPLOADS}/2024/10/Web-Banner-video_03.mp4`,
  stats: [
    { value: 60, suffix: "+", label: "Years of experience" },
    { value: 1250, suffix: "+", label: "Satisfied Customers" },
    { value: 15, suffix: "+", label: "Industries Served" },
  ],
};

export const welcome = {
  eyebrow: "Welcome to K. K. Nag",
  title: "Advanced Polymer Engineered Products for Critical Applications",
  body: "For over six decades, process innovation has been a core strength of K. K. Nag Private Limited. From introducing ‘Thermocole’ as an effective packaging solution to developing advanced polypropylene foam moulded products for next-generation automobiles and drones, we have continued #KKraftingPolymerPossibilities through technical expertise, product design and in-house mould-making capabilities. Our focus on precision engineering and operational excellence enables us to create customised solutions that meet demanding performance requirements while contributing to a safer, more efficient and sustainable future.",
  cta: { label: "About K. K. Nag", href: `${SITE}/company-overview/` },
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
  eyebrow: "Our Business Lines",
  title: "Three Distinctive Business Lines, Using Foam and Rotational Moulding Processes",
  items: [
    {
      title: "Expanded Polypropylene (EPP)",
      text: "We make versatile EPP products that have excellent energy absorption, impact resistance, thermal insulation and buoyancy properties. The Automotive, Dunnage and Drone industries prefer these products because of their multiuse nature.",
      image: "/images/home/business/Expanded-Polypropylene-EPP-1.webp",
      alt: "Expanded-Polypropylene-EPP",
      href: `${SITE}/epp-expanded-polypropylene/`,
    },
    {
      title: "Expanded Polystyrene (EPS)",
      text: "Known for its excellent insulation properties, good compressive strength and chemical as well as bacterial resistance, EPS is the most sought-after material for the packaging of Consumer Durables, Agricultural and Marine produce and Pharmaceuticals.",
      image: "/images/home/business/Frame-269.webp",
      alt: "Expanded Polystyrene (EPS) Product",
      href: `${SITE}/eps-expanded-polystyrene/`,
    },
    {
      title: "Rotomould",
      text: "Large hollow plastic products with complicated designs are best made of LLDPE or HDPE using the Rotomoulding process. We manufacture Storage Tanks, Fuel Tanks, Insulated Tubs for Fisheries, Squatting Slabs and customised industrial products.",
      image: "/images/home/business/Group-1000002992.webp",
      mobileImage: "/images/home/business/Rotomould-3.webp",
      alt: "rotational moulding products",
      href: `${SITE}/rotational-moulding/`,
    },
  ],
};

const industry = (id, label, iconAlt) => ({
  id,
  label,
  icon: `/icons/industries/${id}.webp`,
  iconAlt,
  image: `/images/home/industries/${id}.webp`,
});

export const industries = {
  eyebrow: "Industries we Serve",
  title: ["A Broad and Varied", "Spectrum of Industries"],
  cta: { label: "Request A Call", href: `${SITE}/contact-us/` },
  items: [
    industry("acoustics", "Acoustics", "Acoustic Industry"),
    industry("agriculture", "Agriculture", "Agriculture Industry"),
    industry("automotive", "Automotive", "Automotive Industry"),
    industry("defence", "Defence", "Defence Industry"),
    industry("drone", "Drone", "Drone Industry"),
    industry("earth-moving", "Earth Moving Equipment", "Earthmoving Equipment Industry"),
    industry("marine", "Marine", "Marine Industry"),
    industry("pharmaceuticals", "Pharmaceuticals", "Pharmaceutical Industry"),
    industry("sanitation", "Sanitation", "Sanitation Industry"),
    industry("solar", "Solar", "Solar Industry"),
    industry("telecommunications", "Telecommunications", "Telecom Industry"),
    industry("water-treatment", "Water Treatment", "Water Treatment Industry"),
  ],
};

export const services = {
  eyebrow: "Our Services",
  title: "Meeting Every Demand",
  video: `${UPLOADS}/2024/10/KK-Nag_-desktop-1903x957-1.mp4`,
  mobileVideo: `${UPLOADS}/2024/10/KK_Nagmobile-414x613-1.mp4`,
  items: [
    {
      number: "01",
      title: "End-to-End Solutions",
      text: "‘One Stop Shop’ for all your needs. From Conceptualisation to End Product, we possess the skills and experience to deliver the right solution.",
      href: `${SITE}/end-to-end-solutions/`,
    },
    {
      number: "02",
      title: "Value Engineering",
      text: "We continuously strive to optimise and standardise our customers’ requirements by value engineering their designs and products.",
      href: `${SITE}/value-engineering/`,
    },
    {
      number: "03",
      title: "Assembly",
      text: "We excel at producing complete assemblies so that our customers do not have to spend time and effort on these activities at their end.",
      href: `${SITE}/assembly-services/`,
    },
  ],
};

const T = "/images/home/testimonials";

export const testimonials = {
  eyebrow: "Customer Testimonials",
  title: "What Our Customers Say",
  cta: { label: "Read More Success Stories", href: `${SITE}/case-studies/` },
  items: [
    {
      excerpt:
        `"We had an urgent requirement for a 2000-litre tank and visited K. K. Nag's Rotomoulding plant. Despite facing a VFD failure, the team ensured prompt support, quick production and timely dispatch in the shortest possible time. I was highly impressed with their initiative of immediately arranging and installing the VFD, which reflected their commitment to customer needs. Thanks to the entire K. K. Nag team for their dedicated efforts and..."`,
      full: `"We had an urgent requirement for a 2000-litre tank and visited K. K. Nag's Rotomoulding plant. Despite facing a VFD failure, the team ensured prompt support, quick production and timely dispatch in the shortest possible time. I was highly impressed with their initiative of immediately arranging and installing the VFD, which reflected their commitment to customer needs. Thanks to the entire K. K. Nag team for their dedicated efforts and excellent service. Keep up the great work!"`,
      name: "Swapnil Kamble",
      role: "Purchase Executive",
      logo: { src: `${T}/Mask-group1.svg`, alt: "Om Agro India Logo" },
    },
    {
      excerpt:
        `"We truly appreciate the care and effort put into ensuring the safe and secure loading of all 22 Gaia units. The team's proactive approach, meticulous loading and clear guidance to the driver on precautions showcases professionalism and commitment to preventing any damage in transit. This attention to detail gives us complete peace of mind and sets a benchmark for reliability. We are grateful for the continued support and partnership."`,
      name: "Abdul Rasheed Khan",
      role: "Operations Head",
      logo: { src: `${T}/Group-241-2.webp`, alt: "Competition Team Technology (India) Private Limited logo" },
    },
    {
      excerpt:
        `"We have been working with M/s K. K. Nag Private Limited for our agricultural LLDPE sprayer tanks requirements, and the experience has been exceptional. The team's depth of technical knowledge and their willingness to share valuable guidance on correct tank usage and maintenance have been truly beneficial for our operations. What stands out the most is their customer-centric approach from proactive communication to quick responses and customised solutions they have..."`,
      full: `"We have been working with M/s K. K. Nag Private Limited for our agricultural LLDPE sprayer tanks requirements, and the experience has been exceptional. The team's depth of technical knowledge and their willingness to share valuable guidance on correct tank usage and maintenance have been truly beneficial for our operations. What stands out the most is their customer-centric approach from proactive communication to quick responses and customised solutions they have always ensured that our requirements are met efficiently and effectively. We look forward to continuing this strong partnership."`,
      name: "Dilip Mali",
      role: "Director",
      logo: { src: `${T}/Group-280-1.webp`, alt: "CTTI logo" },
    },
    {
      excerpt:
        `"You and your company will come highly recommended for Technology, Quality, Response and Delivery. You'll certainly be my first choice for any Expanded Polystyrene (EPS) product that I need."`,
      name: "S Nitin Jain",
      role: "Strategic Procurement Manager",
      logo: { src: `${T}/Group-281-1.webp`, alt: "IFB Logo" },
    },
    {
      excerpt:
        `"Thanks for the great work your team have been doing! Your quality and delivery have been top notch, and we really appreciate it. Keep up the fantastic work!"`,
      name: "Rajesh T",
      role: "Procurement Manager",
      logo: { src: `${T}/Group-243-2.webp`, alt: "Toyota logo" },
    },
    {
      excerpt:
        `"As a trusted partner of K. K. Nag for over a decade, we’ve had the privilege of witnessing their unmatched expertise in delivering world-class EPP solutions. K. K. Nag has consistently set the standard for quality, innovation, and customer satisfaction in every aspect of their service. What truly sets them apart is their relentless commitment to our success. K. K. Nag doesn’t just meet expectations – they exceed them."`,
      name: "Company Representative",
      role: "",
      logo: { src: `${T}/image-314.svg`, alt: "Daily Dump Icon" },
    },
    {
      excerpt:
        `"Our partnership with K. K. Nag has been incredibly rewarding. Over the years, their unwavering commitment to quality, cost, and delivery has been evident in every interaction. Their dedication to meeting our requirements with passion and precision has been remarkable. Along with their timely support and expertise, we have consistently experienced high-level competence from them. I highly recommend K. K. Nag to any organisation seeking a reliable supplier partner."`,
      name: "Nishanth B Chandrashekar",
      role: "Assistant Manager – Procurement",
      logo: { src: `${T}/Mask-group.svg`, alt: "Daily Dump Icon" },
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
  eyebrow: "Sustainability Initiatives",
  title: "Our Products and Manufacturing Processes have Minimal Environmental Impact",
  links: [
    { label: "Lean and Green", href: `${SITE}/lean-and-green` },
    { label: "RecyCole", href: `${SITE}/recycole` },
  ],
  features: [
    {
      icon: "/images/home/sustainability/recyclable.webp",
      iconAlt: "Recyclable",
      iconWidth: 40,
      iconHeight: 40,
      title: "100% Recyclable Material",
      text: "EPS and EPP can be recycled multiple times",
    },
    {
      icon: "/images/home/sustainability/kopex-logo-white.webp",
      iconAlt: "KOpEx",
      iconWidth: 123,
      iconHeight: 40,
      title: "K. K. Nag Operational Excellence",
      text: "All divisions Compete, Collaborate and Excel together",
    },
  ],
};
