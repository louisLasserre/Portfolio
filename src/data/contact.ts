export type ContactItem = {
  icon: "phone" | "mail";
  label: string;
  href: string;
};

export const contacts: ContactItem[] = [
  { icon: "phone", label: "06 15 60 70 07", href: "tel:+33615607007" },
  {
    icon: "mail",
    label: "louis.lasserre33@gmail.com",
    href: "mailto:louis.lasserre33@gmail.com",
  },
];
