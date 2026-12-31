// `key` names the label in src/messages/*.json, under "nav".
const SITE = "https://kknag.com";

export const topMenu = [
  { key: "careers", href: `${SITE}/careers/` },
  { key: "contactUs", href: `${SITE}/contact-us/` },
  {
    key: "ourPortals",
    children: [
      { key: "itServiceDesk", href: "https://itservicedesk.kknag.com:4489/", external: true },
      { key: "mouldSanction", href: "https://mouldsanction.kknag.com/login", external: true },
      { key: "pisf", href: `${SITE}/pisf/` },
    ],
  },
  {
    key: "resources",
    children: [
      { key: "blogs", href: `${SITE}/blogs/` },
      { key: "caseStudies", href: `${SITE}/case-studies/` },
      { key: "downloadCentre", href: `${SITE}/download-centre/` },
    ],
  },
];

export const mainMenu = [
  {
    key: "aboutUs",
    children: [
      { key: "cmdsDesk", href: `${SITE}/cmds-desk/` },
      { key: "companyOverview", href: `${SITE}/company-overview/` },
      { key: "ourJourney", href: `${SITE}/our-journey/` },
      { key: "cultureLeadership", href: `${SITE}/culture-and-leadership/` },
      { key: "ourCustomers", href: `${SITE}/our-customers/` },
      { key: "csr", href: `${SITE}/csr-activities/` },
    ],
  },
  { key: "thermocoleStory", href: `${SITE}/the-thermocole-story/` },
  {
    key: "products",
    children: [
      { key: "epp", href: `${SITE}/epp-expanded-polypropylene/` },
      { key: "eps", href: `${SITE}/eps-expanded-polystyrene/` },
      { key: "rotomould", href: `${SITE}/rotational-moulding/` },
    ],
  },
  {
    key: "services",
    children: [
      { key: "endToEnd", href: `${SITE}/end-to-end-solutions/` },
      { key: "valueEngineering", href: `${SITE}/value-engineering/` },
      { key: "assemblyServices", href: `${SITE}/assembly-services/` },
    ],
  },
  {
    key: "sustainability",
    children: [
      { key: "leanGreen", href: `${SITE}/lean-and-green/` },
      { key: "recycole", href: `${SITE}/recycole/` },
    ],
  },
];

export const contactHref = `${SITE}/contact-us/`;

export const footerColumns = [
  {
    key: "aboutUs",
    links: [
      { key: "companyOverview", href: `${SITE}/company-overview/` },
      { key: "ourJourney", href: `${SITE}/our-journey/` },
      { key: "ourCustomers", href: `${SITE}/our-customers/` },
      { key: "csrInitiatives", href: `${SITE}/csr-activities/` },
      { key: "sustainabilityRecycole", href: `${SITE}/recycole/` },
      { key: "contactUs", href: `${SITE}/contact-us/` },
    ],
  },
  {
    key: "products",
    links: [
      { key: "epp", href: `${SITE}/epp-expanded-polypropylene/` },
      { key: "eps", href: `${SITE}/eps-expanded-polystyrene/` },
      { key: "rotomoulding", href: `${SITE}/rotational-moulding/` },
    ],
  },
  {
    key: "industries",
    links: [
      { key: "automotive", href: `${SITE}/epp-automotive/` },
      { key: "drone", href: `${SITE}/foam-drone-components-protective-packaging/` },
      { key: "agriculture", href: `${SITE}/rotomoulding-for-agriculture/` },
      { key: "eppDunnage", href: `${SITE}/epp-dunnage-packaging/` },
    ],
  },
  {
    key: "services",
    links: [
      { key: "endToEnd", href: `${SITE}/end-to-end-solutions/` },
      { key: "valueEngineering", href: `${SITE}/value-engineering/` },
      { key: "assemblyServices", href: `${SITE}/assembly-services/` },
      { key: "customMould", href: `${SITE}/custom-mould-manufacturer/` },
    ],
  },
  {
    key: "resources",
    links: [
      { key: "blogs", href: `${SITE}/blogs/` },
      { key: "caseStudies", href: `${SITE}/case-studies/` },
      { key: "downloadCentre", href: `${SITE}/download-centre/` },
    ],
  },
  {
    key: "quickLinks",
    links: [
      { key: "annualReturns", href: `${SITE}/wp-content/uploads/2024/10/K-K-Nag_Form_MGT_7_for-DSC.pdf` },
      { key: "csrPolicy", href: `${SITE}/wp-content/uploads/2024/10/K.-K.-Nag-CSR-Policy.pdf` },
      { key: "pisfSubmission", href: `${SITE}/pisf-application/` },
      { key: "pisfTracker", href: `${SITE}/pisf-tracker/` },
      { key: "privacyPolicy", href: `${SITE}/privacy-policy/` },
      { key: "terms", href: `${SITE}/terms-and-conditions/` },
    ],
  },
];

export const socialLinks = [
  { network: "facebook", label: "Facebook", href: "https://www.facebook.com/KKNagPvtLtd" },
  { network: "x", label: "X", href: "https://x.com/KKNagPvtLtd" },
  { network: "instagram", label: "Instagram", href: "https://www.instagram.com/k.k.nagprivatelimited/" },
  { network: "youtube", label: "YouTube", href: "https://www.youtube.com/@KKNagOfficial" },
  { network: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/k-k-nag-pvt-ltd" },
];

export const whatsappHref = "https://wa.me/+918484883464";
