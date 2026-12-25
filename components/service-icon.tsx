const paths: Record<string, string> = {
  "marketing-strategy": "M6 38 L18 24 L27 31 L42 11 M33 11 H42 V20 M6 43 H42",
  "brand-identity": "M24 5 L42 15 V33 L24 43 L6 33 V15 Z M16 16 L32 32 M32 16 L16 32",
  "graphic-design": "M8 40 L11 29 L33 7 L41 15 L19 37 Z M28 12 L36 20 M11 29 L19 37",
  "digital-advertising": "M7 19 V29 H15 L33 39 V9 L15 19 Z M39 18 A9 9 0 0 1 39 30 M14 29 L17 41 H22 L20 32",
  "social-media": "M6 8 H34 V28 H18 L10 35 V28 H6 Z M39 16 H42 V36 H38 V42 L31 36 H22 V33",
  seo: "M21 7 A14 14 0 1 0 21 35 A14 14 0 1 0 21 7 M31 31 L42 42 M14 24 V21 M21 24 V14 M28 24 V18",
  "email-leads": "M5 11 H43 V37 H5 Z M5 12 L24 27 L43 12",
  "web-design": "M5 8 H43 V40 H5 Z M5 16 H43 M18 23 L12 28 L18 33 M30 23 L36 28 L30 33",
  "content-video": "M5 12 H31 V36 H5 Z M31 21 L43 14 V34 L31 27 M14 19 V29 L22 24 Z",
  "ai-marketing": "M14 14 H34 V34 H14 Z M20 14 V6 M28 14 V6 M20 42 V34 M28 42 V34 M14 20 H6 M14 28 H6 M42 20 H34 M42 28 H34 M21 21 L27 27 M27 21 L21 27",
};

export const ServiceIcon = ({ slug }: { slug: string }) => (
  <svg className="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d={paths[slug]} />
  </svg>
);
