export interface ProductItem {
  id: number;
  name: string;
  image: string;
  alt: string;
  slug: string;
  productSlug?: string;
  description: string;
  isLockProduct?: boolean;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 1,
    name: "CCTV SURVEILLANCE CAMERAS",
    image: "/images/products/cctv-surveillance-camera-kollam.jpg",
    alt: "High-Definition 4K CCTV Security Cameras Kollam - TechSmart Systems",
    slug: "/services/cctv-installation",
    description:
      "Color night vision, 4K UHD, and AI human/vehicle detection weatherproof surveillance cameras.",
  },
  {
    id: 2,
    name: "ESSL BIOMETRIC ATTENDANCE SYSTEM",
    image: "/images/products/biometric-attendance-fingerprint-machine.jpg",
    alt: "eSSL Biometric Attendance and AI Face Recognition Machine Kerala - TechSmart Systems",
    slug: "/services/biometric-attendance",
    description:
      "Touchless AI face recognition and optical fingerprint time attendance terminals.",
  },
  {
    id: 3,
    name: "SMART GATE AUTOMATION",
    image: "/images/products/automatic-motorized-sliding-swing-gate.jpg",
    alt: "Motorized Automatic Sliding and Swing Gate Automation - TechSmart Systems",
    slug: "/services/gate-automation",
    description:
      "Heavy-duty sliding and swing gate motors with remote keyfob and smartphone app controls.",
  },
  {
    id: 4,
    name: "HOME & OFFICE AUTOMATION",
    image: "/images/products/smart-home-automation-controller-iot.jpg",
    alt: "Smart Home and Office Automation Switch Panels Kerala - TechSmart Systems",
    slug: "/services/home-automation",
    description:
      "Modular glass touch switch panels, automated scene lighting, and appliance controls.",
  },
  {
    id: 5,
    name: "DOOR ACCESS CONTROL SYSTEM",
    image: "/images/products/rfid-card-keypad-door-access-control.png",
    alt: "Electronic Door Access Control and Smart Door Lock Kollam - TechSmart Systems",
    slug: "/services/access-control",
    description:
      "Electromagnetic EM locks, biometric fingerprint handles, and RFID access controllers.",
  },
  {
    id: 6,
    name: "VIDEO DOOR PHONE",
    image: "/images/products/ip-video-door-phone-intercom-display.jpg",
    alt: "Color Touchscreen Video Door Phone and Intercom System Kerala - TechSmart Systems",
    slug: "/services/video-door-phone",
    description:
      "Color indoor touchscreen displays with night vision doorbells and door unlock triggers.",
  },
  {
    id: 7,
    name: "CPU Card",
    image: "/images/products/Lock/CPU_Card.png",
    alt: "CPU Card - TechSmart Systems",
    slug: "/products/cpu-card",
    productSlug: "cpu-card",
    description:
      "CPU Card smart access keycard for electronic hotel locks and commercial access control systems, supplied and supported by TechSmart Systems in Kollam and across Kerala.",
    isLockProduct: true,
  },
  {
    id: 8,
    name: "FE-1",
    image: "/images/products/Lock/FE-1.png",
    alt: "FE-1 - TechSmart Systems",
    slug: "/products/fe-1",
    productSlug: "fe-1",
    description:
      "FE-1 electronic smart lock solution for hotels, resorts, offices, and residences, supplied and installed by TechSmart Systems across Kollam and Kerala.",
    isLockProduct: true,
  },
  {
    id: 9,
    name: "HANDHELD-SERVICE-UNIT",
    image: "/images/products/Lock/HANDHELD-SERVICE-UNIT.png",
    alt: "HANDHELD-SERVICE-UNIT - TechSmart Systems",
    slug: "/products/handheld-service-unit",
    productSlug: "handheld-service-unit",
    description:
      "HANDHELD-SERVICE-UNIT for programming, initializing, and maintaining electronic hotel door lock systems, available from TechSmart Systems across Kerala.",
    isLockProduct: true,
  },
  {
    id: 10,
    name: "HL100",
    image: "/images/products/Lock/HL100.png",
    alt: "HL100 - TechSmart Systems",
    slug: "/products/hl100",
    productSlug: "hl100",
    description:
      "HL100 smart hotel door lock system designed for reliable hospitality and commercial access control, supplied and installed by TechSmart Systems across Kerala.",
    isLockProduct: true,
  },
  {
    id: 11,
    name: "HL200",
    image: "/images/products/Lock/HL200.jpg",
    alt: "HL200 - TechSmart Systems",
    slug: "/products/hl200",
    productSlug: "hl200",
    description:
      "HL200 smart hotel door lock system built for secure guest room and commercial entry management, supplied and installed by TechSmart Systems across Kerala.",
    isLockProduct: true,
  },
  {
    id: 12,
    name: "HL400",
    image: "/images/products/Lock/HL400.png",
    alt: "HL400 - TechSmart Systems",
    slug: "/products/hl400",
    productSlug: "hl400",
    description:
      "HL400 smart hotel door lock system engineered for modern hotels, resorts, and commercial properties, supplied and installed by TechSmart Systems across Kerala.",
    isLockProduct: true,
  },
  {
    id: 13,
    name: "HL500",
    image: "/images/products/Lock/HL500.png",
    alt: "HL500 - TechSmart Systems",
    slug: "/products/hl500",
    productSlug: "hl500",
    description:
      "HL500 smart hotel door lock system offering dependable RFID keycard access and security, supplied and installed by TechSmart Systems across Kerala.",
    isLockProduct: true,
  },
  {
    id: 14,
    name: "HL600",
    image: "/images/products/Lock/HL600.png",
    alt: "HL600 - TechSmart Systems",
    slug: "/products/hl600",
    productSlug: "hl600",
    description:
      "HL600 smart hotel door lock system designed for seamless hospitality room access and security management, supplied and installed by TechSmart Systems across Kerala.",
    isLockProduct: true,
  },
  {
    id: 15,
    name: "HL700",
    image: "/images/products/Lock/HL700.png",
    alt: "HL700 - TechSmart Systems",
    slug: "/products/hl700",
    productSlug: "hl700",
    description:
      "HL700 smart hotel door lock system delivering modern electronic access control for hotels and commercial spaces, supplied and installed by TechSmart Systems across Kerala.",
    isLockProduct: true,
  },
  {
    id: 16,
    name: "HLSW-MF-Grey",
    image: "/images/products/Lock/HLSW-MF-Grey.png",
    alt: "HLSW-MF-Grey - TechSmart Systems",
    slug: "/products/hlsw-mf-grey",
    productSlug: "hlsw-mf-grey",
    description:
      "HLSW-MF-Grey hotel lock system accessory in grey finish, supplied and installed by TechSmart Systems for hospitality and commercial projects across Kerala.",
    isLockProduct: true,
  },
  {
    id: 17,
    name: "HLSW-MF-White",
    image: "/images/products/Lock/HLSW-MF-White.png",
    alt: "HLSW-MF-White - TechSmart Systems",
    slug: "/products/hlsw-mf-white",
    productSlug: "hlsw-mf-white",
    description:
      "HLSW-MF-White hotel lock system accessory in white finish, supplied and installed by TechSmart Systems for hospitality and commercial projects across Kerala.",
    isLockProduct: true,
  },
  {
    id: 18,
    name: "Hotel Lock Broucher",
    image: "/images/products/Lock/Hotel Lock Broucher.png",
    alt: "Hotel Lock Broucher - TechSmart Systems",
    slug: "/products/hotel-lock-broucher",
    productSlug: "hotel-lock-broucher",
    description:
      "Hotel Lock Broucher showcasing our range of electronic hotel door locks, keycards, encoders, and hospitality access solutions at TechSmart Systems.",
    isLockProduct: true,
  },
  {
    id: 19,
    name: "Hotel Management Software",
    image: "/images/products/Lock/Hotel Management Software.png",
    alt: "Hotel Management Software - TechSmart Systems",
    slug: "/products/hotel-management-software",
    productSlug: "hotel-management-software",
    description:
      "Hotel Management Software for front-desk check-in, guest keycard issuance, and room lock management, provided and configured by TechSmart Systems across Kerala.",
    isLockProduct: true,
  },
  {
    id: 20,
    name: "RFID-Encoder",
    image: "/images/products/Lock/RFID-Encoder.png",
    alt: "RFID-Encoder - TechSmart Systems",
    slug: "/products/rfid-encoder",
    productSlug: "rfid-encoder",
    description:
      "RFID-Encoder desktop unit for writing, issuing, and managing guest and staff keycards for hotel lock systems, supplied by TechSmart Systems across Kerala.",
    isLockProduct: true,
  },
  {
    id: 21,
    name: "S50",
    image: "/images/products/Lock/S50.png",
    alt: "S50 - TechSmart Systems",
    slug: "/products/s50",
    productSlug: "s50",
    description:
      "S50 RFID smart keycard for electronic hotel door locks and access control systems, supplied by TechSmart Systems in Kollam and across Kerala.",
    isLockProduct: true,
  },
  {
    id: 22,
    name: "S70",
    image: "/images/products/Lock/S70.png",
    alt: "S70 - TechSmart Systems",
    slug: "/products/s70",
    productSlug: "s70",
    description:
      "S70 RFID smart keycard for electronic hotel door locks and multi-zone access control systems, supplied by TechSmart Systems in Kollam and across Kerala.",
    isLockProduct: true,
  },
];

export const LOCK_PRODUCTS = PRODUCTS.filter((product) => product.isLockProduct);

export function getLockProductBySlug(slug: string): ProductItem | undefined {
  return LOCK_PRODUCTS.find((product) => product.productSlug === slug);
}
