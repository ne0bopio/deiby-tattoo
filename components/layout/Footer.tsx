import { SITE_NAME, SOCIAL_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.07)] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-12">
        <span className="font-(family-name:--font-cormorant) text-lg tracking-[0.25em] uppercase text-[#f0ebe3]">
          {SITE_NAME}
        </span>

        <ul className="flex gap-8">
          {SOCIAL_LINKS.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                className="text-xs tracking-widest uppercase text-[#7a7268] transition-colors hover:text-[#c8a96e]"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-xs tracking-wider text-[#7a7268]">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
