"use client";

import Image from "next/image";
import { useLang } from "@/i18n/LanguageContext";
import type { Img } from "@/data/projects";
import Floating from "./Floating";
import Placeholder from "./Placeholder";

// گرید عکس‌های عمودی. اگر عکس کم باشد، تا حداقل ۸ خانه Placeholder می‌گذارد.
export default function AboutGallery({
  images,
  minimum = 8,
}: {
  images: Img[];
  minimum?: number;
}) {
  const { d, num } = useLang();
  const items: (Img | null)[] = [...images];
  while (items.length < minimum) items.push(null);

  return (
    <ul className="grid grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
      {items.map((img, i) => (
        <li
          key={img ? `${img.src}-${i}` : `empty-${i}`}
          className={i % 2 === 1 ? "mt-8 sm:mt-0 lg:mt-14" : ""}
        >
          <Floating
            rotate={i % 2 === 0 ? -5 : 5}
            scaleFrom={0.9}
            scaleTo={1}
            lift={30}
          >
            <div
              className="relative w-full overflow-hidden bg-deep"
              style={{
                aspectRatio: img ? `${img.width} / ${img.height}` : "9 / 16",
              }}
            >
              {img ? (
                <Image
                  src={img.src}
                  alt={`${d.about.photo} ${num(i + 1)}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover"
                />
              ) : (
                <Placeholder label={d.about.photo} className="h-full" />
              )}
            </div>
          </Floating>
        </li>
      ))}
    </ul>
  );
}