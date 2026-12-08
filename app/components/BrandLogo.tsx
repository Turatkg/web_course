import Image from "next/image";

// Логотиптин 3 өлчөмү: sm (Footer), md (сабак шапкасы), lg (башкы бет Navbar)
const sizeStyles = {
  sm: { px: 28, className: "h-7 w-7 rounded-lg" },
  md: { px: 32, className: "h-8 w-8 rounded-lg" },
  lg: { px: 40, className: "h-10 w-10 rounded-xl shadow-sm" },
} as const;

interface BrandLogoProps {
  size?: keyof typeof sizeStyles; // Логотиптин өлчөмү (демейки: "md")
  priority?: boolean; // true болсо сүрөт биринчи кезекте жүктөлөт
}

// Компаниянын логотибин бүт сайтта бир жерден башкаруучу жалпы компонент (DRY)
export function BrandLogo({ size = "md", priority = false }: BrandLogoProps) {
  const { px, className } = sizeStyles[size];

  return (
    <Image
      src="/logo_appitc.jpeg"
      alt="AppITC Logo"
      width={px}
      height={px}
      priority={priority}
      className={`${className} border border-slate-200 bg-white object-cover`}
    />
  );
}
