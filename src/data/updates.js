// Latest Updates posts; titles are in src/messages/*.json under updates.posts, by `id`.
// Content as rendered on https://kknag.com/ (captured 22 Dec 2026).
export const posts = [
  {
    "date": "2026-12-02",
    "id": "rotomoulded-municipal-waste-bins-vs-metal-and-frp",
    "image": "/images/home/updates/image-2.jpg",
    "href": "https://kknag.com/blogs/rotomoulded-municipal-waste-bins-vs-metal-and-frp/",
    "type": "blog"
  },
  {
    "date": "2026-11-25",
    "id": "polymer-solutions-battery-energy-storage-supply-chains",
    "image": "/images/home/updates/image-20.webp",
    "href": "https://kknag.com/blogs/polymer-solutions-battery-energy-storage-supply-chains/",
    "type": "blog"
  },
  {
    "date": "2026-11-24",
    "id": "engineered-protection-custom-epp-dunnage-for-automotive-sunroof-assemblies",
    "image": "/images/home/updates/case-study-engineered-protection.webp",
    "href": "https://kknag.com/case-studies/engineered-protection-custom-epp-dunnage-for-automotive-sunroof-assemblies/",
    "type": "case-study"
  },
  {
    "date": "2026-11-18",
    "id": "epo-foam-lightweight-drone-components",
    "image": "/images/home/updates/image-18.webp",
    "href": "https://kknag.com/blogs/epo-foam-lightweight-drone-components/",
    "type": "blog"
  },
  {
    "date": "2026-11-11",
    "id": "epp-protective-packaging-germany-d2c-brands",
    "image": "/images/home/updates/image-16.png",
    "href": "https://kknag.com/blogs/epp-protective-packaging-germany-d2c-brands/",
    "type": "blog"
  },
  {
    "date": "2026-11-04",
    "id": "epp-solutions-mining-construction-equipment-cabins",
    "image": "/images/home/updates/image-11.png",
    "href": "https://kknag.com/blogs/epp-solutions-mining-construction-equipment-cabins/",
    "type": "blog"
  },
  {
    "date": "2026-10-28",
    "id": "hvac-duct-insulation-epp",
    "image": "/images/home/updates/oct-blog-3-mobile.png",
    "href": "https://kknag.com/blogs/hvac-duct-insulation-epp/",
    "type": "blog"
  },
  {
    "date": "2026-10-21",
    "id": "rotomoulded-septic-tanks-bio-toilets-modern-sanitation",
    "image": "/images/home/updates/octblog-featured.jpg",
    "href": "https://kknag.com/blogs/rotomoulded-septic-tanks-bio-toilets-modern-sanitation/",
    "type": "blog"
  },
  {
    "date": "2026-10-19",
    "id": "how-epp-improves-automotive-acoustics-nvh-performance",
    "image": "/images/home/updates/kknagblogt.png",
    "href": "https://kknag.com/blogs/how-epp-improves-automotive-acoustics-nvh-performance/",
    "type": "blog"
  },
  {
    "date": "2026-10-07",
    "id": "calculate-savings-reusable-polymer-solutions",
    "image": "/images/home/updates/kknag-reusable-polymer-solutions-thumbnail.webp",
    "href": "https://kknag.com/blogs/calculate-savings-reusable-polymer-solutions/",
    "type": "blog"
  },
  {
    "date": "2026-09-30",
    "id": "circularity-in-polymer-manufacturing",
    "image": "/images/home/updates/blog3-mob.png",
    "href": "https://kknag.com/blogs/circularity-in-polymer-manufacturing/",
    "type": "blog"
  },
  {
    "date": "2026-09-23",
    "id": "returnable-epp-dunnage-painted-automotive-parts",
    "image": "/images/home/updates/image-7.webp",
    "href": "https://kknag.com/blogs/returnable-epp-dunnage-painted-automotive-parts/",
    "type": "blog"
  },
  {
    "date": "2026-04-02",
    "id": "track-tested-engineering-advancing-epp-cores-for-formula-racing",
    "image": "/images/home/updates/Case-Study-Banner-11.jpg",
    "href": "https://kknag.com/case-studies/track-tested-engineering-advancing-epp-cores-for-formula-racing/",
    "type": "case-study"
  },
  {
    "date": "2026-03-09",
    "id": "precision-in-every-detail-delivering-a-customised-3-metre-heavy-duty-floater",
    "image": "/images/home/updates/Case-Study-Banner-101.jpg",
    "href": "https://kknag.com/case-studies/precision-in-every-detail-delivering-a-customised-3-metre-heavy-duty-floater/",
    "type": "case-study"
  },
  {
    "date": "2026-03-09",
    "id": "tolerance-matters-advancing-tight-spec-eps-trays-for-explosive-safety",
    "image": "/images/home/updates/Case-Study-Banner-09.jpg",
    "href": "https://kknag.com/case-studies/eps-case-studies/tolerance-matters-advancing-tight-spec-eps-trays-for-explosive-safety/",
    "type": "case-study"
  },
  {
    "date": "2026-03-09",
    "id": "smart-design-meets-sustainability-reinventing-the-composter-bin",
    "image": "/images/home/updates/Case-Study-Banner-081.jpg",
    "href": "https://kknag.com/case-studies/smart-design-meets-sustainability-reinventing-the-composter-bin/",
    "type": "case-study"
  },
  {
    "date": "2026-03-09",
    "id": "engineering-safety-custom-dunnage-for-high-value-lithium-ion-battery-packs",
    "image": "/images/home/updates/Case-Study-Banner-07.jpg",
    "href": "https://kknag.com/case-studies/engineering-safety-custom-dunnage-for-high-value-lithium-ion-battery-packs/",
    "type": "case-study"
  },
  {
    "date": "2026-09-16",
    "id": "engineering-led-packaging-export-ready-products",
    "image": "/images/home/updates/image-6.png",
    "href": "https://kknag.com/blogs/engineering-led-packaging-export-ready-products/",
    "type": "blog"
  }
];

const pick = (hrefs) => hrefs.map((href) => posts.find((p) => p.href === href));

export const updateTabs = [
  { id: 'latest-update', posts: pick(["https://kknag.com/blogs/rotomoulded-municipal-waste-bins-vs-metal-and-frp/", "https://kknag.com/blogs/polymer-solutions-battery-energy-storage-supply-chains/", "https://kknag.com/case-studies/engineered-protection-custom-epp-dunnage-for-automotive-sunroof-assemblies/", "https://kknag.com/blogs/epo-foam-lightweight-drone-components/", "https://kknag.com/blogs/epp-protective-packaging-germany-d2c-brands/", "https://kknag.com/blogs/epp-solutions-mining-construction-equipment-cabins/", "https://kknag.com/blogs/hvac-duct-insulation-epp/", "https://kknag.com/blogs/rotomoulded-septic-tanks-bio-toilets-modern-sanitation/", "https://kknag.com/blogs/how-epp-improves-automotive-acoustics-nvh-performance/", "https://kknag.com/blogs/calculate-savings-reusable-polymer-solutions/", "https://kknag.com/blogs/circularity-in-polymer-manufacturing/", "https://kknag.com/blogs/returnable-epp-dunnage-painted-automotive-parts/"]) },
  { id: 'case-studies', posts: pick(["https://kknag.com/case-studies/engineered-protection-custom-epp-dunnage-for-automotive-sunroof-assemblies/", "https://kknag.com/case-studies/track-tested-engineering-advancing-epp-cores-for-formula-racing/", "https://kknag.com/case-studies/precision-in-every-detail-delivering-a-customised-3-metre-heavy-duty-floater/", "https://kknag.com/case-studies/eps-case-studies/tolerance-matters-advancing-tight-spec-eps-trays-for-explosive-safety/", "https://kknag.com/case-studies/smart-design-meets-sustainability-reinventing-the-composter-bin/", "https://kknag.com/case-studies/engineering-safety-custom-dunnage-for-high-value-lithium-ion-battery-packs/"]) },
  { id: 'blogs', posts: pick(["https://kknag.com/blogs/rotomoulded-municipal-waste-bins-vs-metal-and-frp/", "https://kknag.com/blogs/polymer-solutions-battery-energy-storage-supply-chains/", "https://kknag.com/blogs/epo-foam-lightweight-drone-components/", "https://kknag.com/blogs/epp-protective-packaging-germany-d2c-brands/", "https://kknag.com/blogs/epp-solutions-mining-construction-equipment-cabins/", "https://kknag.com/blogs/hvac-duct-insulation-epp/", "https://kknag.com/blogs/rotomoulded-septic-tanks-bio-toilets-modern-sanitation/", "https://kknag.com/blogs/how-epp-improves-automotive-acoustics-nvh-performance/", "https://kknag.com/blogs/calculate-savings-reusable-polymer-solutions/", "https://kknag.com/blogs/circularity-in-polymer-manufacturing/", "https://kknag.com/blogs/returnable-epp-dunnage-painted-automotive-parts/", "https://kknag.com/blogs/engineering-led-packaging-export-ready-products/"]) },
];
