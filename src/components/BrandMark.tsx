import type { HTMLAttributes } from "react";
import { asset } from "@/lib/asset";

// نسبت عرض به ارتفاع فایل brand-logo.png (874 × 287)
const RATIO = 874 / 287;

// لوگوی کامل استودیو. فایل فقط شکل را می‌دهد (ماسک) و رنگ از کلاس‌های
// text-... می‌آید. اندازه با متغیر CSS به نام --h (ارتفاع) تعیین می‌شود:
// مثلاً className="[--h:64px] lg:[--h:96px]"
export default function BrandMark({
  className = "",
  style,
  ...rest
}: HTMLAttributes<HTMLSpanElement>) {
  const mask = `url(${asset("/images/site/brand-logo.png")})`;

  return (
    <span
      aria-hidden="true"
      className={`block bg-current ${className}`}
      style={{
        height: "var(--h, 100px)",
        width: `calc(var(--h, 100px) * ${RATIO.toFixed(4)})`,
        WebkitMaskImage: mask,
        maskImage: mask,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        ...style,
      }}
      {...rest}
    />
  );
}