export type SiteSettings = {
  name: string;
  subtitle: string;
  location: string;
  whatsappNumber: string;
  whatsappConfirmed: boolean;
  phoneNumber: string;
  email: string;
  address: string;
  paymentAccounts: PaymentAccount[];
  coordinates: { latitude: number; longitude: number } | null;
  openingHours: { service: string; hours: string }[];
  socialLinks: { label: string; url: string }[];
};

export type PaymentOperator = "wave" | "orange_money" | "free_money";

export type PaymentAccount = {
  id: string;
  operator: PaymentOperator;
  number: string;
};

export const businessContactDetails = {
  address: "Quartier Médine, Sokone, Sénégal",
  email: "annifadione@gmail.com",
  phoneNumbers: [
    { display: "33 948 30 11", href: "tel:+221339483011" },
    { display: "77 905 51 67", href: "tel:+221779055167" },
    { display: "77 364 64 19", href: "tel:+221773646419" },
  ],
};

export function getBusinessPhoneNumbers(configuredPhone: string) {
  return [
    ...new Set([
      configuredPhone.trim(),
      ...businessContactDetails.phoneNumbers.map(({ display }) => display),
    ].filter(Boolean)),
  ];
}

export const site: SiteSettings = {
  name: "Keur Ana-Fi",
  subtitle: "Maison des Bolongs",
  location: "Sokone · Sine-Saloum · Sénégal",
  whatsappNumber: "",
  whatsappConfirmed: false,
  phoneNumber: "",
  email: "",
  address: "",
  paymentAccounts: [],
  coordinates: null,
  openingHours: [],
  socialLinks: [],
};

export const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Hébergement", href: "/hebergement" },
  { label: "Restaurant & Bar", href: "/restaurant" },
  { label: "Galerie", href: "/galerie" },
  { label: "Événements", href: "/evenements" },
  { label: "Contact", href: "/contact" },
];

