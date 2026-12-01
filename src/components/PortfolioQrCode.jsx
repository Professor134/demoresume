import { QRCodeSVG } from "qrcode.react";

export default function PortfolioQrCode({ image, size = 88, className = "" }) {
  const portfolioUrl = new URL(import.meta.env.BASE_URL, window.location.origin).href;
  return image ? (
    <img className={className} src={image} alt="QR code linking to the portfolio" />
  ) : (
    <QRCodeSVG
      className={className}
      value={portfolioUrl}
      size={size}
      level="M"
      title="QR code linking to the portfolio"
      bgColor="#ffffff"
      fgColor="#111827"
    />
  );
}
