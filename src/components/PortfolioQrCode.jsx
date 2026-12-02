import { QRCodeSVG } from "qrcode.react";

export default function PortfolioQrCode({ value, href, image, size = 88, className = "", title = "QR code linking to the portfolio" }) {
  const target = href || value || new URL(import.meta.env.BASE_URL, window.location.origin).href;
  return (
    <a className="portfolio-qr-link" href={target} aria-label={title} title={title}>
      {image ? (
        <img className={className} src={image} alt={title} width={size} height={size} />
      ) : (
        <QRCodeSVG
          className={className}
          value={value || target}
          size={size}
          level="M"
          title={title}
          bgColor="#ffffff"
          fgColor="#111827"
        />
      )}
    </a>
  );
}
