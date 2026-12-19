// "use client";

// import AccentText from "@/i18n/AccentText";
// import { useLang } from "@/i18n/LanguageContext";
// import { site } from "@/lib/site";
// import ContactForm from "./ContactForm";
// import Container from "./Container";
// import Reveal from "./Reveal";

// // لینک هر روش تماس. ترتیب با d.contact.methods یکی است: تلفن، ایمیل، واتساپ
// const links = [
//   { href: `tel:${site.phone}`, external: false },
//   {
//     href: `https://mail.google.com/mail/u/0/?to=${site.email}&fs=1&tf=cm`,
//     external: true,
//   },
//   { href: `https://wa.me/${site.whatsapp}`, external: true },
// ];

// // صفحه‌ی تماس server است (برای metadata)؛ متن‌هایش در این کامپوننت کلاینت‌اند.
// export default function ContactView() {
//   const { d, num, isRTL } = useLang();
//   const c = d.contact;

//   return (
//     <main className="min-h-screen overflow-x-clip pb-24 pt-36 text-white md:pt-44">
//       <Container size="narrow">
//         <Reveal>
//           <header className="mb-20 text-center md:mb-24">
//             <span className="mb-6 block text-[10px] tracking-[0.4em] text-white/40 md:text-xs rtl:text-sm">
//               {c.eyebrow}
//             </span>

//             <h1 className="text-3xl font-light tracking-[0.06em] md:text-5xl rtl:leading-[1.4]">
//               <AccentText t={c.title} />
//             </h1>

//             <div className="mx-auto my-7 h-2 w-2 rotate-45 bg-gold" />

//             <p className="mx-auto max-w-2xl text-sm font-light leading-8 tracking-wide text-white/50 md:text-base rtl:leading-9">
//               {c.intro}
//             </p>
//           </header>
//         </Reveal>

//         <div className="grid grid-cols-1 gap-10 border-t border-white/10 pt-10 md:grid-cols-3 md:gap-8">
//           {c.methods.map((method, index) => (
//             <Reveal key={method.label} delay={index * 120} className="h-full">
//               <article className="flex h-full flex-col items-start">
//                 <span className="mb-7 text-xs tracking-[0.25em] text-gold/80 rtl:text-sm">
//                   {num(`0${index + 1}`)} / {method.label}
//                 </span>
//                 <h2 className="mb-3 text-xl font-light">{method.title}</h2>
//                 <p className="mb-7 max-w-xs text-sm leading-7 text-white/45 rtl:leading-8">
//                   {method.text}
//                 </p>
//                 <a
//                   href={links[index].href}
//                   target={links[index].external ? "_blank" : undefined}
//                   rel={links[index].external ? "noopener noreferrer" : undefined}
//                   className="mt-auto border-b border-gold/50 pb-2 text-xs tracking-[0.12em] text-white/80 transition-colors duration-300 hover:border-gold hover:text-gold rtl:text-sm"
//                 >
//                   {method.action} {isRTL ? "↖" : "↗"}
//                 </a>
//               </article>
//             </Reveal>
//           ))}
//         </div>

//         {/* هدف لینک‌های «ارسال درخواست» و «شروع گفتگو» */}
//         <section
//           id="inquiry"
//           className="mt-24 scroll-mt-32 border-t border-white/10 pt-12 md:mt-32 md:pt-16"
//         >
//           <Reveal>
//             <div className="mb-12 max-w-xl">
//               <span className="text-[10px] tracking-[0.3em] text-gold rtl:text-xs">
//                 {c.inquiryEyebrow}
//               </span>
//               <h2 className="mt-4 text-2xl font-light md:text-3xl rtl:leading-[1.4]">
//                 {c.inquiryTitle}
//               </h2>
//               <p className="mt-4 text-sm leading-7 text-white/45 rtl:leading-8">
//                 {c.inquiryText}
//               </p>
//             </div>
//           </Reveal>

//           <ContactForm />
//         </section>

//         <Reveal>
//           <div className="mt-24 border-t border-white/10 pt-10 text-center md:mt-32 md:pt-14">
//             <p className="text-xs tracking-[0.2em] text-white/40 rtl:text-sm">
//               {c.closing1}
//             </p>
//             <p className="mt-4 text-xl font-light md:text-2xl">{c.closing2}</p>
//           </div>
//         </Reveal>
//       </Container>
//     </main>
//   );
// }

"use client";

import AccentText from "@/i18n/AccentText";
import { useLang } from "@/i18n/LanguageContext";
import { site } from "@/lib/site";
import ContactForm from "./ContactForm";
import Container from "./Container";
import Reveal from "./Reveal";

// لینک هر روش تماس. ترتیب با d.contact.methods یکی است: تلفن، ایمیل، واتساپ
const links = [
  { href: `tel:${site.phone}`, external: false },
  {
    href: `https://mail.google.com/mail/u/0/?to=${site.email}&fs=1&tf=cm`,
    external: true,
  },
  { href: `https://wa.me/${site.whatsapp}`, external: true },
];

// صفحه‌ی تماس server است (برای metadata)؛ متن‌هایش در این کامپوننت کلاینت‌اند.
export default function ContactView() {
  const { d, num, isRTL } = useLang();
  const c = d.contact;

  // فقط شبکه‌هایی که لینک دارند نمایش داده می‌شوند
  const socials = [
    { label: c.office.instagram, href: site.instagram },
    { label: c.office.telegram, href: site.telegram },
  ].filter((item) => item.href);

  return (
    <main className="min-h-screen overflow-x-clip pb-24 pt-36 text-white md:pt-44">
      <Container size="narrow">
        <Reveal>
          <header className="mb-20 text-center md:mb-24">
            <span className="mb-6 block text-[10px] tracking-[0.4em] text-white/40 md:text-xs rtl:text-sm">
              {c.eyebrow}
            </span>

            <h1 className="text-3xl font-light tracking-[0.06em] md:text-5xl rtl:leading-[1.4]">
              <AccentText t={c.title} />
            </h1>

            <div className="mx-auto my-7 h-2 w-2 rotate-45 bg-gold" />

            <p className="mx-auto max-w-2xl text-sm font-light leading-8 tracking-wide text-white/50 md:text-base rtl:leading-9">
              {c.intro}
            </p>
          </header>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 border-t border-white/10 pt-10 md:grid-cols-3 md:gap-8">
          {c.methods.map((method, index) => (
            <Reveal key={method.label} delay={index * 120} className="h-full">
              <article className="flex h-full flex-col items-start">
                <span className="mb-7 text-xs tracking-[0.25em] text-gold/80 rtl:text-sm">
                  {num(`0${index + 1}`)} / {method.label}
                </span>
                <h2 className="mb-3 text-xl font-light">{method.title}</h2>
                <p className="mb-7 max-w-xs text-sm leading-7 text-white/45 rtl:leading-8">
                  {method.text}
                </p>
                <a
                  href={links[index].href}
                  target={links[index].external ? "_blank" : undefined}
                  rel={links[index].external ? "noopener noreferrer" : undefined}
                  className="mt-auto border-b border-gold/50 pb-2 text-xs tracking-[0.12em] text-white/80 transition-colors duration-300 hover:border-gold hover:text-gold rtl:text-sm"
                >
                  {method.action} {isRTL ? "↖" : "↗"}
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        {/* دفتر و شبکه‌های اجتماعی */}
        <Reveal>
          <div className="mt-16 grid grid-cols-1 gap-6 border-t border-white/10 pt-10 md:grid-cols-[1fr_2fr] md:gap-8">
            <span className="text-xs tracking-[0.25em] text-gold/80 rtl:text-sm">
              {c.office.label}
            </span>
            <div>
              <h2 className="mb-3 text-xl font-light">{c.office.title}</h2>
              <p className="max-w-md text-sm leading-7 text-white/60 rtl:leading-8">
                {c.office.address}
              </p>
              <p className="mt-1 text-sm text-white/40">{c.office.city}</p>

              {socials.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  {socials.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-b border-gold/50 pb-1 text-xs tracking-[0.12em] text-white/80 transition-colors duration-300 hover:border-gold hover:text-gold rtl:text-sm"
                    >
                      {item.label} {isRTL ? "↖" : "↗"}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* هدف لینک‌های «ارسال درخواست» و «شروع گفتگو» */}
        <section
          id="inquiry"
          className="mt-24 scroll-mt-32 border-t border-white/10 pt-12 md:mt-32 md:pt-16"
        >
          <Reveal>
            <div className="mb-12 max-w-xl">
              <span className="text-[10px] tracking-[0.3em] text-gold rtl:text-xs">
                {c.inquiryEyebrow}
              </span>
              <h2 className="mt-4 text-2xl font-light md:text-3xl rtl:leading-[1.4]">
                {c.inquiryTitle}
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/45 rtl:leading-8">
                {c.inquiryText}
              </p>
            </div>
          </Reveal>

          <ContactForm />
        </section>

        <Reveal>
          <div className="mt-24 border-t border-white/10 pt-10 text-center md:mt-32 md:pt-14">
            <p className="text-xs tracking-[0.2em] text-white/40 rtl:text-sm">
              {c.closing1}
            </p>
            <p className="mt-4 text-xl font-light md:text-2xl">{c.closing2}</p>
          </div>
        </Reveal>
      </Container>
    </main>
  );
}