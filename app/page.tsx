'use client';

import { useState } from 'react';
import {
  Coins,
  Clock,
  Wallet,
  ShieldCheck,
  Phone,
  MapPin,
  Menu,
  X,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

// Цены за грамм золота (в тенге за 1 грамм)
const GOLD_PRICES: { probe: string; pricePerGram: number; label: string }[] = [
  { probe: '585', pricePerGram: 28200, label: 'AU 585' },
  { probe: '750', pricePerGram: 36154, label: 'AU 750' },
  { probe: '999', pricePerGram: 48200, label: 'AU 999' },
];

const DAILY_RATE = 0.105; // % в день

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProbe, setActiveProbe] = useState('585');
  const [weight, setWeight] = useState<string>('');

  const currentPrice =
    GOLD_PRICES.find((p) => p.probe === activeProbe)?.pricePerGram ?? 0;
  const numericWeight = parseFloat(weight.replace(',', '.')) || 0;
  const estimate = Math.round(currentPrice * numericWeight);
  const formattedEstimate = estimate.toLocaleString('ru-RU');

  const navLinks = [
    { label: 'Цены', href: '#prices' },
    { label: 'Калькулятор', href: '#calculator' },
    { label: 'Контакты', href: '#contacts' },
  ];

  const services = [
    {
      icon: Coins,
      title: 'Залог золота',
      description:
        'Оценка jewellery и золотых изделий любой пробы. Деньги в день обращения.',
    },
    {
      icon: Clock,
      title: 'Продление',
      description:
        'Продлите срок займа онлайн или в офисе — без переплат и скрытых комиссий.',
    },
    {
      icon: Wallet,
      title: 'Частичное погашение',
      description:
        'Погашайте долг частями и снижайте процент. Полная гибкость условий.',
    },
  ];

  const faq = [
    {
      q: 'Какие документы нужны для залога?',
      a: 'Достаточно удостоверения личности. Оценка золота производится бесплатно на месте.',
    },
    {
      q: 'На какой срок выдаётся заём?',
      a: 'Стандартный срок — 30 дней с возможностью продления. Ставка 0,105% в день.',
    },
    {
      q: 'Можно ли выкупить изделие раньше срока?',
      a: 'Да, выкуп возможен в любой день. Процент пересчитывается по фактическому количеству дней.',
    },
    {
      q: 'Сохраняется ли моё изделие в безопасности?',
      a: 'Все залоги хранятся в индивидуальных ячейках под охраной и видеонаблюдением.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0F172A] text-[#F8FAFC]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0F172A]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D4AF37] text-[#0F172A]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold tracking-tight">
              ЛИДЕР<span className="text-[#D4AF37]"> KZ</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/70 transition-colors hover:text-[#D4AF37]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button
              className="bg-[#D4AF37] text-[#0F172A] hover:bg-[#D4AF37]/90"
              asChild
            >
              <a href="#calculator">Оценить залог</a>
            </Button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Меню"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/5 bg-[#0F172A] px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-white/80"
                >
                  {link.label}
                </a>
              ))}
              <Button className="bg-[#D4AF37] text-[#0F172A] hover:bg-[#D4AF37]/90" asChild>
                <a href="#calculator" onClick={() => setMenuOpen(false)}>
                  Оценить залог
                </a>
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-20 pb-16 sm:px-6 sm:pt-28 sm:pb-24">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#D4AF37]/20 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-medium text-[#D4AF37]">
            <Sparkles className="h-3.5 w-3.5" />
            Лицензированный ломбард в Казахстане
          </div>
          <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl sm:leading-[1.1]">
            Деньги под залог золота{' '}
            <span className="text-[#D4AF37]">за 15 минут</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-base text-white/60 sm:text-lg">
            Выгодные цены на золото 585, 750 и 999 пробы. Честная оценка,
            прозрачные условия и быстрое оформление.
          </p>
        </div>

        {/* Price cards */}
        <div id="prices" className="relative mx-auto mt-14 max-w-6xl scroll-mt-20">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
            {GOLD_PRICES.map((item) => (
              <div
                key={item.probe}
                className="rounded-xl border border-[#D4AF37]/40 bg-white/[0.03] p-6 text-center transition-all hover:border-[#D4AF37] hover:bg-white/[0.06] sm:p-8"
              >
                <div className="mb-3 text-sm font-medium uppercase tracking-wider text-[#D4AF37]">
                  {item.label}
                </div>
                <div className="text-3xl font-bold sm:text-4xl">
                  {item.pricePerGram.toLocaleString('ru-RU')}{' '}
                  <span className="text-xl font-semibold text-white/60 sm:text-2xl">
                    ₸/г
                  </span>
                </div>
                <div className="mt-2 text-xs text-white/40">
                  цена за 1 грамм
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="scroll-mt-16 bg-white px-4 py-20 text-[#0F172A] sm:px-6 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
              Калькулятор залога
            </h2>
            <p className="mt-3 text-sm text-[#0F172A]/60 sm:text-base">
              Выберите пробу и укажите вес изделия, чтобы узнать предварительную
              сумму.
            </p>
          </div>

          <div className="rounded-xl border border-[#0F172A]/10 bg-[#F8FAFC] p-6 sm:p-8">
            {/* Probe tabs */}
            <div className="mb-6">
              <label className="mb-3 block text-sm font-medium text-[#0F172A]/70">
                Проба золота
              </label>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {GOLD_PRICES.map((item) => (
                  <button
                    key={item.probe}
                    onClick={() => setActiveProbe(item.probe)}
                    className={`rounded-lg border px-3 py-3 text-sm font-semibold transition-all ${
                      activeProbe === item.probe
                        ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#0F172A]'
                        : 'border-[#0F172A]/15 bg-white text-[#0F172A]/60 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Weight input */}
            <div className="mb-6">
              <label
                htmlFor="weight"
                className="mb-3 block text-sm font-medium text-[#0F172A]/70"
              >
                Вес изделия (граммы)
              </label>
              <Input
                id="weight"
                type="text"
                inputMode="decimal"
                placeholder="Например, 10"
                value={weight}
                onChange={(e) =>
                  setWeight(e.target.value.replace(/[^0-9.,]/g, ''))
                }
                className="h-12 border-[#0F172A]/15 bg-white text-base"
              />
            </div>

            {/* Result */}
            <div className="rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/5 p-6 text-center">
              <div className="text-sm font-medium text-[#0F172A]/60">
                Предварительная оценка
              </div>
              <div className="mt-2 text-4xl font-bold text-[#B8941F] sm:text-5xl">
                {numericWeight > 0 ? `${formattedEstimate} ₸` : '— ₸'}
              </div>
              {numericWeight > 0 && (
                <div className="mt-3 text-xs text-[#0F172A]/50">
                  За 30 дней переплата:{' '}
                  <span className="font-semibold text-[#0F172A]/70">
                    {Math.round((estimate * DAILY_RATE * 30) / 100).toLocaleString(
                      'ru-RU'
                    )}{' '}
                    ₸
                  </span>
                </div>
              )}
            </div>

            <p className="mt-5 text-center text-xs text-[#0F172A]/50">
              Предварительный расчёт. Точная сумма определяется экспертом при
              осмотре изделия.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
              Наши услуги
            </h2>
            <p className="mt-3 text-sm text-white/60 sm:text-base">
              Полный цикл услуг по работе с залогами золота
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-[#D4AF37]/40 hover:bg-white/[0.05] sm:p-8"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] transition-colors group-hover:bg-[#D4AF37] group-hover:text-[#0F172A]">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{service.title}</h3>
                <p className="text-sm leading-relaxed text-white/60">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold tracking-tight sm:text-3xl">
            Частые вопросы
          </h2>
          <Accordion type="single" collapsible className="space-y-3">
            {faq.map((item, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-5"
              >
                <AccordionTrigger className="text-left text-base font-medium hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-white/60">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacts" className="scroll-mt-16 border-t border-white/10 bg-[#0B1120] px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D4AF37] text-[#0F172A]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <span className="text-lg font-bold tracking-tight">
                  ЛИДЕР<span className="text-[#D4AF37]"> KZ</span>
                </span>
              </div>
              <p className="text-sm text-white/50">
                Лицензированный ломбард в Казахстане. Деньги под залог золота
                быстро и прозрачно.
              </p>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">
                Контакты
              </h4>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  <a href="tel:+77001234567" className="hover:text-[#D4AF37]">
                    +7 700 123 45 67
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#D4AF37]" />
                  <span>г. Алматы, ул. Абая, 150</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">
                Документы
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="#" className="text-white/70 hover:text-[#D4AF37]">
                    Правила
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/70 hover:text-[#D4AF37]">
                    Политика ПДн
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center">
            <p>
              Лицензия № [PLACEHOLDER] · Ставка: {DAILY_RATE}% в день ·
              Срок займа: 30 дней
            </p>
            <p>© {new Date().getFullYear()} Ломбард «Лидер KZ»</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
