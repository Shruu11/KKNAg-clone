const SITE = "https://kknag.com";

export const topMenu = [
  { label: "Careers", href: `${SITE}/careers/` },
  { label: "Contact Us", href: `${SITE}/contact-us/` },
  {
    label: "Our Portals",
    children: [
      { label: "IT Service Desk", href: "https://itservicedesk.kknag.com:4489/", external: true },
      { label: "Mould Sanction System", href: "https://mouldsanction.kknag.com/login", external: true },
      { label: "PISF", href: `${SITE}/pisf/` },
    ],
  },
  {
    label: "Resources",
    children: [
      { label: "Blogs", href: `${SITE}/blogs/` },
      { label: "Case Studies", href: `${SITE}/case-studies/` },
      { label: "Download Centre", href: `${SITE}/download-centre/` },
    ],
  },
];

export const mainMenu = [
  {
    label: "About Us",
    children: [
      { label: "From the CMD’s Desk", href: `${SITE}/cmds-desk/` },
      { label: "Company Overview", href: `${SITE}/company-overview/` },
      { label: "Our Journey", href: `${SITE}/our-journey/` },
      { label: "Culture and Leadership", href: `${SITE}/culture-and-leadership/` },
      { label: "Our Customers", href: `${SITE}/our-customers/` },
      { label: "Corporate Social Responsibility", href: `${SITE}/csr-activities/` },
    ],
  },
  { label: "The Thermocole Story", href: `${SITE}/the-thermocole-story/` },
  {
    label: "Products",
    children: [
      { label: "Expanded Polypropylene (EPP)", href: `${SITE}/epp-expanded-polypropylene/` },
      { label: "Expanded Polystyrene (EPS)", href: `${SITE}/eps-expanded-polystyrene/` },
      { label: "Rotomould", href: `${SITE}/rotational-moulding/` },
    ],
  },
  {
    label: "Services",
    children: [
      { label: "End-to-End Solutions", href: `${SITE}/end-to-end-solutions/` },
      { label: "Value Engineering", href: `${SITE}/value-engineering/` },
      { label: "Assembly Services", href: `${SITE}/assembly-services/` },
    ],
  },
  {
    label: "Sustainability Initiatives",
    children: [
      { label: "Lean and Green", href: `${SITE}/lean-and-green/` },
      { label: "RecyCole", href: `${SITE}/recycole/` },
    ],
  },
];

export const contactHref = `${SITE}/contact-us/`;

export const languages = ["EN", "HI", "MR", "TA"];

export const footerColumns = [
  {
    title: "About Us",
    links: [
      { label: "Company Overview", href: `${SITE}/company-overview/` },
      { label: "Our Journey", href: `${SITE}/our-journey/` },
      { label: "Our Customers", href: `${SITE}/our-customers/` },
      { label: "CSR Initiatives", href: `${SITE}/csr-activities/` },
      { label: "Sustainability - RecyCole", href: `${SITE}/recycole/` },
      { label: "Contact Us", href: `${SITE}/contact-us/` },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Expanded Polypropylene (EPP)", href: `${SITE}/epp-expanded-polypropylene/` },
      { label: "Expanded Polystyrene (EPS)", href: `${SITE}/eps-expanded-polystyrene/` },
      { label: "Rotomoulding", href: `${SITE}/rotational-moulding/` },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Automotive", href: `${SITE}/epp-automotive/` },
      { label: "Drone", href: `${SITE}/foam-drone-components-protective-packaging/` },
      { label: "Agriculture", href: `${SITE}/rotomoulding-for-agriculture/` },
      { label: "EPP Dunnage", href: `${SITE}/epp-dunnage-packaging/` },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "End-to-End Solutions", href: `${SITE}/end-to-end-solutions/` },
      { label: "Value Engineering", href: `${SITE}/value-engineering/` },
      { label: "Assembly Services", href: `${SITE}/assembly-services/` },
      { label: "Custom Mould Manufacturing", href: `${SITE}/custom-mould-manufacturer/` },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blogs", href: `${SITE}/blogs/` },
      { label: "Case Studies", href: `${SITE}/case-studies/` },
      { label: "Download Centre", href: `${SITE}/download-centre/` },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "Annual Returns", href: `${SITE}/wp-content/uploads/2024/10/K-K-Nag_Form_MGT_7_for-DSC.pdf` },
      { label: "CSR Policy", href: `${SITE}/wp-content/uploads/2024/10/K.-K.-Nag-CSR-Policy.pdf` },
      { label: "PISF Submission", href: `${SITE}/pisf-application/` },
      { label: "PISF Tracker", href: `${SITE}/pisf-tracker/` },
      { label: "Privacy Policy", href: `${SITE}/privacy-policy/` },
      { label: "Terms & Conditions", href: `${SITE}/terms-and-conditions/` },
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
