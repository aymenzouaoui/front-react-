import React, { useState } from "react";

type Props = React.ImgHTMLAttributes<HTMLImageElement> & {
  fallbackSrc?: string;
};

const defaultFallback =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'><rect width='100%' height='100%' fill='%23EFEFEF'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='32' fill='%232E2E2E'>Image</text></svg>";

export default function ImageWithFallback({ src, fallbackSrc = defaultFallback, alt, ...rest }: Props) {
  const [currentSrc, setCurrentSrc] = useState<string | undefined>(src);
  return <img src={currentSrc} alt={alt} onError={() => setCurrentSrc(fallbackSrc)} {...rest} />;
}
