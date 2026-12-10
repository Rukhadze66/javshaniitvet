interface BrandLogoProps {
  dark?: boolean;
}

export default function BrandLogo({ dark = false }: BrandLogoProps) {
  const className = dark ? "brand brand-dark" : "brand";

  return (
    <a className={className} href="#home" aria-label="ჯავშანი მთავარი">
      <img src="/javshani-logo.png" alt="ჯავშანი" />
    </a>
  );
}
