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
  address: "Quartier Kandé Alassane, Route de Kolda, Ziguinchor, Sénégal",
  email: "campingcasamance6@gmail.com",
  phoneNumbers: [
    { display: "33 991 70 39", href: "tel:+221339917039" },
    { display: "77 557 31 08", href: "tel:+221775573108" },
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
  name: "Camping Casamance",
  subtitle: "Hôtel & Camping-Car",
  location: "Ziguinchor · Casamance · Sénégal",
  whatsappNumber: "",
  whatsappConfirmed: false,
  phoneNumber: "",
  email: "campingcasamance6@gmail.com",
  address: "Quartier Kandé Alassane, Route de Kolda, Ziguinchor, Sénégal",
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

