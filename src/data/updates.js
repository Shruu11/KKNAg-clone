// Latest Updates content as rendered on https://kknag.com/ (captured 22 Dec 2026).
export const posts = [
  {
    "date": "2 December 2026",
    "title": "Rotomoulded Municipal Waste Bins: Why Cities Are Moving Away from Metal and FRP",
    "image": "/images/home/updates/image-2.jpg",
    "href": "https://kknag.com/blogs/rotomoulded-municipal-waste-bins-vs-metal-and-frp/",
    "type": "blog"
  },
  {
    "date": "25 November 2026",
    "title": "How Polymer Solutions Support Battery and Energy Storage Supply Chains",
    "image": "/images/home/updates/image-20.webp",
    "href": "https://kknag.com/blogs/polymer-solutions-battery-energy-storage-supply-chains/",
    "type": "blog"
  },
  {
    "date": "24 November 2026",
    "title": "Engineered Protection: Custom EPP Dunnage for Automotive Sunroof Assemblies",
    "image": "/images/home/updates/case-study-engineered-protection.webp",
    "href": "https://kknag.com/case-studies/engineered-protection-custom-epp-dunnage-for-automotive-sunroof-assemblies/",
    "type": "case-study"
  },
  {
    "date": "18 November 2026",
    "title": "How EPO Supports Lightweight and Durable Drone Component Design",
    "image": "/images/home/updates/image-18.webp",
    "href": "https://kknag.com/blogs/epo-foam-lightweight-drone-components/",
    "type": "blog"
  },
  {
    "date": "11 November 2026",
    "title": "Why D2C and E-Commerce Brands in Germany Are Considering EPP Protective Packaging",
    "image": "/images/home/updates/image-16.png",
    "href": "https://kknag.com/blogs/epp-protective-packaging-germany-d2c-brands/",
    "type": "blog"
  },
  {
    "date": "4 November 2026",
    "title": "Role of EPP Solutions in Mining and Construction Equipment Cabins",
    "image": "/images/home/updates/image-11.png",
    "href": "https://kknag.com/blogs/epp-solutions-mining-construction-equipment-cabins/",
    "type": "blog"
  },
  {
    "date": "28 October 2026",
    "title": "HVAC Duct Insulation Solutions: How EPP Supports Energy-Efficient Systems",
    "image": "/images/home/updates/oct-blog-3-mobile.png",
    "href": "https://kknag.com/blogs/hvac-duct-insulation-epp/",
    "type": "blog"
  },
  {
    "date": "21 October 2026",
    "title": "Rotomoulded Septic Tanks and Bio-Toilets for Modern Sanitation",
    "image": "/images/home/updates/octblog-featured.jpg",
    "href": "https://kknag.com/blogs/rotomoulded-septic-tanks-bio-toilets-modern-sanitation/",
    "type": "blog"
  },
  {
    "date": "19 October 2026",
    "title": "How EPP Improves Automotive Acoustics and NVH Performance",
    "image": "/images/home/updates/kknagblogt.png",
    "href": "https://kknag.com/blogs/how-epp-improves-automotive-acoustics-nvh-performance/",
    "type": "blog"
  },
  {
    "date": "7 October 2026",
    "title": "How to Calculate Savings from Switching to Reusable Polymer Solutions",
    "image": "/images/home/updates/kknag-reusable-polymer-solutions-thumbnail.webp",
    "href": "https://kknag.com/blogs/calculate-savings-reusable-polymer-solutions/",
    "type": "blog"
  },
  {
    "date": "30 September 2026",
    "title": "How K. K. Nag Builds Circularity into Polymer Manufacturing",
    "image": "/images/home/updates/blog3-mob.png",
    "href": "https://kknag.com/blogs/circularity-in-polymer-manufacturing/",
    "type": "blog"
  },
  {
    "date": "23 September 2026",
    "title": "Returnable EPP Dunnage for Class-A Painted Automotive Parts",
    "image": "/images/home/updates/image-7.webp",
    "href": "https://kknag.com/blogs/returnable-epp-dunnage-painted-automotive-parts/",
    "type": "blog"
  },
  {
    "date": "2 April 2026",
    "title": "Track-Tested Engineering: Advancing EPP Cores for Formula Racing",
    "image": "/images/home/updates/Case-Study-Banner-11.jpg",
    "href": "https://kknag.com/case-studies/track-tested-engineering-advancing-epp-cores-for-formula-racing/",
    "type": "case-study"
  },
  {
    "date": "9 March 2026",
    "title": "Precision in Every Detail: Delivering a Customised 3-Metre Heavy-Duty Floater",
    "image": "/images/home/updates/Case-Study-Banner-101.jpg",
    "href": "https://kknag.com/case-studies/precision-in-every-detail-delivering-a-customised-3-metre-heavy-duty-floater/",
    "type": "case-study"
  },
  {
    "date": "9 March 2026",
    "title": "Tolerance Matters: Advancing Tight-Spec EPS Trays for Explosive Safety",
    "image": "/images/home/updates/Case-Study-Banner-09.jpg",
    "href": "https://kknag.com/case-studies/eps-case-studies/tolerance-matters-advancing-tight-spec-eps-trays-for-explosive-safety/",
    "type": "case-study"
  },
  {
    "date": "9 March 2026",
    "title": "Smart Design Meets Sustainability: Reinventing the Composter Bin",
    "image": "/images/home/updates/Case-Study-Banner-081.jpg",
    "href": "https://kknag.com/case-studies/smart-design-meets-sustainability-reinventing-the-composter-bin/",
    "type": "case-study"
  },
  {
    "date": "9 March 2026",
    "title": "Engineering Safety: Custom Dunnage for High-Value Lithium-Ion Battery Packs",
    "image": "/images/home/updates/Case-Study-Banner-07.jpg",
    "href": "https://kknag.com/case-studies/engineering-safety-custom-dunnage-for-high-value-lithium-ion-battery-packs/",
    "type": "case-study"
  },
  {
    "date": "16 September 2026",
    "title": "How Engineering-Led Packaging Makes Industrial Products Export-Ready",
    "image": "/images/home/updates/image-6.png",
    "href": "https://kknag.com/blogs/engineering-led-packaging-export-ready-products/",
    "type": "blog"
  }
];

const pick = (hrefs) => hrefs.map((href) => posts.find((p) => p.href === href));

export const updateTabs = [
  { id: 'latest-update', label: 'Latest Updates', posts: pick(["https://kknag.com/blogs/rotomoulded-municipal-waste-bins-vs-metal-and-frp/", "https://kknag.com/blogs/polymer-solutions-battery-energy-storage-supply-chains/", "https://kknag.com/case-studies/engineered-protection-custom-epp-dunnage-for-automotive-sunroof-assemblies/", "https://kknag.com/blogs/epo-foam-lightweight-drone-components/", "https://kknag.com/blogs/epp-protective-packaging-germany-d2c-brands/", "https://kknag.com/blogs/epp-solutions-mining-construction-equipment-cabins/", "https://kknag.com/blogs/hvac-duct-insulation-epp/", "https://kknag.com/blogs/rotomoulded-septic-tanks-bio-toilets-modern-sanitation/", "https://kknag.com/blogs/how-epp-improves-automotive-acoustics-nvh-performance/", "https://kknag.com/blogs/calculate-savings-reusable-polymer-solutions/", "https://kknag.com/blogs/circularity-in-polymer-manufacturing/", "https://kknag.com/blogs/returnable-epp-dunnage-painted-automotive-parts/"]) },
  { id: 'case-studies', label: 'Case Studies', posts: pick(["https://kknag.com/case-studies/engineered-protection-custom-epp-dunnage-for-automotive-sunroof-assemblies/", "https://kknag.com/case-studies/track-tested-engineering-advancing-epp-cores-for-formula-racing/", "https://kknag.com/case-studies/precision-in-every-detail-delivering-a-customised-3-metre-heavy-duty-floater/", "https://kknag.com/case-studies/eps-case-studies/tolerance-matters-advancing-tight-spec-eps-trays-for-explosive-safety/", "https://kknag.com/case-studies/smart-design-meets-sustainability-reinventing-the-composter-bin/", "https://kknag.com/case-studies/engineering-safety-custom-dunnage-for-high-value-lithium-ion-battery-packs/"]) },
  { id: 'blogs', label: 'Blogs', posts: pick(["https://kknag.com/blogs/rotomoulded-municipal-waste-bins-vs-metal-and-frp/", "https://kknag.com/blogs/polymer-solutions-battery-energy-storage-supply-chains/", "https://kknag.com/blogs/epo-foam-lightweight-drone-components/", "https://kknag.com/blogs/epp-protective-packaging-germany-d2c-brands/", "https://kknag.com/blogs/epp-solutions-mining-construction-equipment-cabins/", "https://kknag.com/blogs/hvac-duct-insulation-epp/", "https://kknag.com/blogs/rotomoulded-septic-tanks-bio-toilets-modern-sanitation/", "https://kknag.com/blogs/how-epp-improves-automotive-acoustics-nvh-performance/", "https://kknag.com/blogs/calculate-savings-reusable-polymer-solutions/", "https://kknag.com/blogs/circularity-in-polymer-manufacturing/", "https://kknag.com/blogs/returnable-epp-dunnage-painted-automotive-parts/", "https://kknag.com/blogs/engineering-led-packaging-export-ready-products/"]) },
];
