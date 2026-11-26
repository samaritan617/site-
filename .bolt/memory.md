# Project memory

## Product intent & audience

- Single-page landing/prototype for «Лидер KZ», a pawnshop in Kazakhstan offering cash loans against gold collateral.
- Interface language: Russian.
- Target users: individuals seeking fast short-term loans secured by gold (585/750/999 purity).
- Core promise: money in ~15 minutes; transparent per-gram gold prices.

## Brand personality & voice

- Premium minimalism; trustworthy, concise, financial tone.
- Russian-language UI copy; currency in Kazakhstani Tenge (₸).
- Avoid imitating M-Lombard or other competitors.

## Visual design & UX direction

- Stack: Next.js App Router + Tailwind CSS + Lucide React icons; shadcn/ui-style components (cards, buttons, inputs, accordion).
- Colors: background `#0F172A` (dark navy), accent `#D4AF37` (gold), text `#F8FAFC`.
- Typography: Inter or Manrope (Manrope chosen in implementation).
- Layout: generous spacing, `rounded-xl`, thin borders; gold-bordered price cards on dark hero.
- Sections: Header (logo, nav, CTA, mobile menu) → Hero with 3 gold price cards → Calculator (light `#FFFFFF` background, purity tabs, weight input, large gold result, disclaimer) → Services (3 dark cards with Lucide icons: Залог золота, Продление, Частичное погашение) → FAQ accordion → Footer (contacts, license placeholder, daily rate 0.105%, Правила / Политика ПДн links).
- Mobile-first; must validate at 375px width.
- Calculator is a preliminary estimate; final amount set by expert.

## Decisions, constraints & rationale

- Gold prices centralized in a `GOLD_PRICES` constant at top of page file for easy updates.
- Gold purity values and prices: AU 585 = 28 200 ₸, AU 750 = 36 154 ₸, AU 999 = 48 200 ₸ per gram.
- License number left as placeholder intentionally.
- Server/client component boundaries respected: `"use client"` used where hooks are needed.
- Build verified successful.

## Open questions & assumptions

- License number, full contact details, and legal doc URLs are placeholders pending real data.
- Gold prices assumed static; real values may need periodic updates or CMS/API.
- No actual lead form submission backend; CTA likely scroll/anchor only.