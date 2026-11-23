// Public explanatory facts, not provider clients or executable setup actions.
export const setupDelivery = {
  anveo: { status: "implemented", automaticPurchase: false },
  forwarding: { status: "implemented", providerDependent: true },
} as const;

export const serviceChoices = [
  {
    title: "signal / directly onboarded",
    marker: "built-in onramp",
    description: "heyphony get signal prepares installation, registration or desktop linking, and verification. the default uses a persistent android phone as the identity of record; heyphony receives the sms code, then the phone links a desktop. qr scans and account approval remain yours.",
  },
  {
    title: "whatsapp / choose the number class first",
    marker: "mobile-range signup",
    description: "choose a mobile-range number, such as a uk virtual mobile number or an australian mobile number. register the account on a persistent phone, then link the desktop. a generic +1 cloud did is not the documented signup path; a country code alone does not guarantee acceptance.",
  },
  {
    title: "google / check signup eligibility",
    marker: "number-dependent",
    description: "the repository notes that uk or australian mobile numbers tend to work for google verification too. this is number-selection guidance, not a built-in google onramp or a guarantee that verification will succeed.",
  },
];

export const mobileNumberChoices = [
  { title: "united kingdom / +44", description: "choose an eligible 07 mobile range for mobile-class signup. 03 business numbers may receive sms, but are not interchangeable with mobile ranges; avoid geographic 01 / 02 numbers for this task." },
  { title: "australia / +61", description: "choose a mobile-range number, not a geographic fixed line. the repository places australia in its pricier band." },
  { title: "sweden / +46", description: "choose a mobile-range number. the repository lists sweden alongside the uk in its standard band." },
  { title: "lithuania / +370", description: "choose a mobile-range number rather than a geographic fixed line. listed in the standard band." },
  { title: "poland / +48", description: "choose a mobile-range number rather than a geographic fixed line. listed in the standard band." },
  { title: "netherlands / +31", description: "another documented mobile-range option, in the pricier band. check the actual range and provider stock before ordering." },
];