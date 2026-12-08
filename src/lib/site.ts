export const siteUrl = process.env.APP_URL || "https://allstarutilities.com";
export const publicSiteUrl = "https://allstarutilities.com";

export const business = {
  name: "All-Star Utilities",
  tagline: "Twin Cities Utility Specialists",
  phone: "612-710-8892",
  phoneHref: "16127108892",
  emergencyPhone: "651-248-1697",
  emergencyPhoneHref: "16512481697",
  fax: "612-460-9370",
  email: "jim@mb-servicesllc.com",
  primaryAddress: "27498 Olinda Trail, Lindstrom, MN 55045",
  hours: {
    summary: "Weekdays 7 a.m. to 5 p.m. Closed Saturday and Sunday.",
    weekdays: "Mon-Fri: 7 a.m. to 5 p.m.",
    weekend: "Sat-Sun: Closed",
    opens: "07:00",
    closes: "17:00",
  },
  founded: "2014",
  founder: "Mike Boston",
  warranty: "10-year craftsmanship warranty",
  warrantyStatement:
    "Our goal is to exceed your expectations – which is why we offer a 10-year craftsmanship warranty on everything we do.",
  credentials: [
    "Perma-Liner Certification #701271",
    "Confined Space Certification",
    "State of Minnesota Plumbing Bond #PB735090",
    "State of Minnesota Licensed Pipe Layer #8308",
    "St. Paul Right of Way License #20140000887",
    "BBB A+",
  ],
};

export const minnesota = {
  abbreviation: "MN",
  zipMin: 55001,
  zipMax: 56763,
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/residential-sewer-water", label: "Residential" },
  { href: "/commercial-sewer-water", label: "Commercial" },
  { href: "/service-areas", label: "Service Areas" },
];

export const serviceAreas = {
  minneapolis: [
    "Calhoun Isles",
    "Camden",
    "Central",
    "Uptown",
    "Southwest",
    "University",
    "Nokomis",
    "Longfellow",
    "Near North",
    "Powderhorn",
  ],
  stPaul: [
    "Highwood Hills",
    "Greater East Side",
    "West Side",
    "Dayton's Bluff",
    "Payne-Phalen",
    "North End",
    "Frogtown",
    "Summit-University",
    "West 7th/Fort Road",
    "Como Park",
    "Hamline Midway",
    "Saint Anthony Park",
    "Union Park",
    "Macalester-Groveland",
    "Highland Park",
    "Summit Hill",
    "Downtown",
  ],
};
