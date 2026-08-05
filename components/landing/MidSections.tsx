'use client';
import whyData from '@/assets/why-data.jpg?w=800&format=webp';
import whyEngineer from '@/assets/why-engineer.jpg?w=800&format=webp';
import whyTransparent from '@/assets/why-transparent.jpg?w=800&format=webp';
import whyVillage from '@/assets/why-village.jpg?w=800&format=webp';
import Image from 'next/image';
import { useRef } from 'react';
import { Icon, Reveal, SectionLabel } from './primitives';

export function Services() {
  return (
    <section id='services' className='bg-brand-cream py-20 md:py-28'>
      <div className='mx-auto max-w-7xl px-5 md:px-10'>
        <Reveal>
          <div className='max-w-3xl'>
            <SectionLabel>The solution</SectionLabel>
            <h2 className='mt-6 font-display text-[clamp(2rem,5.5vw,3.6rem)] font-extrabold leading-[1] tracking-[-0.025em] text-brand-espresso'>
              Everything your laptop needs, in one place
            </h2>
          </div>
        </Reveal>

        <div className='mt-12 grid grid-cols-1 gap-4 md:grid-cols-6'>
          <Reveal className='md:col-span-3 lg:col-span-4'>
            <article className='grain relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-brand-espresso p-7 transition-transform duration-500 hover:-translate-y-1 sm:p-9'>
              <div className='relative'>
                <Icon
                  name='troubleshoot'
                  className='text-[34px] text-brand-terracotta'
                />
                <h3 className='mt-6 font-display text-3xl font-extrabold tracking-tight text-brand-cream sm:text-4xl'>
                  Laptop diagnosis
                </h3>
                <p className='mt-4 max-w-md font-sans text-[15px] leading-relaxed text-brand-stone'>
                  We don&apos;t guess, we test. Full hardware and software
                  diagnostic before any repair starts, so you know exactly
                  what&apos;s wrong and what it costs.
                </p>
              </div>
              <div className='relative mt-10 flex flex-wrap gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-brand-stone'>
                {['Hardware', 'Software', 'Thermals', 'Power'].map((t) => (
                  <span
                    key={t}
                    className='rounded-full border border-brand-taupe/50 px-3 py-1'
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal
            delay={80}
            className='md:col-span-3 lg:col-span-2 lg:row-span-2'
          >
            <article className='flex h-full flex-col justify-between rounded-3xl bg-brand-terracotta p-7 transition-transform duration-500 hover:-translate-y-1 sm:p-9'>
              <div>
                <Icon
                  name='hard_drive'
                  className='text-[34px] text-brand-espresso'
                />
                <h3 className='mt-6 font-display text-3xl font-extrabold tracking-tight text-brand-espresso'>
                  Data recovery
                </h3>
                <p className='mt-4 font-sans text-[15px] leading-relaxed text-brand-espresso/80'>
                  Deleted files, corrupted drives, crashed systems. If your data
                  can be recovered, we&apos;ll recover it.
                </p>
              </div>
              <p className='mt-10 font-display text-lg font-bold leading-snug text-brand-espresso'>
                Your files matter more than your device.
              </p>
            </article>
          </Reveal>

          {(
            [
              [
                'bug_report',
                'Troubleshooting',
                'Slow laptop, software conflicts, weird errors. We isolate the issue fast and fix it, not just restart it and hope.',
              ],
              [
                'shield_lock',
                'Anti-virus installation',
                "Full malware cleanup plus proper antivirus setup, so the problem doesn't come back in two weeks.",
              ],
              [
                'laptop_mac',
                'Sales of laptops',
                "Need a new or upgraded machine? We sell laptops we'd actually trust our own clients with, checked and ready to work.",
              ],
            ] as const
          ).map(([icon, title, body], i) => (
            <Reveal
              key={title}
              delay={140 + i * 70}
              className={
                i === 2
                  ? 'md:col-span-6 lg:col-span-4'
                  : 'md:col-span-3 lg:col-span-2'
              }
            >
              <article className='flex h-full flex-col rounded-3xl border border-brand-stone bg-brand-stone/25 p-7 transition-colors duration-500 hover:border-brand-taupe hover:bg-brand-stone/50'>
                <Icon name={icon} className='text-[28px] text-brand-taupe' />
                <h3 className='mt-5 font-display text-xl font-bold tracking-tight text-brand-espresso'>
                  {title}
                </h3>
                <p className='mt-3 max-w-md font-sans text-sm leading-relaxed text-brand-taupe'>
                  {body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const REASONS = [
  {
    n: '01',
    title: 'Engineer-led, not guesswork',
    body: 'Led by Engr. Michael Gbadebo, every repair goes through proper diagnosis before a single screw is touched.',
    icon: 'engineering',
    image: whyEngineer,
    alt: 'Engineer running a diagnostic check on an open laptop at a repair bench',
  },
  {
    n: '02',
    title: 'Right in the heart of Computer Village',
    body: "Computer Village is where Nigeria's real tech expertise lives. We're not a random repair spot, we're inside the ecosystem that sets the standard.",
    icon: 'location_city',
    image: whyVillage,
    alt: 'Computer Village, Ikeja Lagos street with tech shops and signage',
  },
  {
    n: '03',
    title: 'We protect your data first',
    body: 'Before any repair touches your system, we prioritize backing up and protecting whatever data is recoverable. Your files are the real asset, not the machine.',
    icon: 'encrypted',
    image: whyData,
    alt: 'Hard drive connected to a data recovery station',
  },
  {
    n: '04',
    title: 'Transparent, no surprise bills',
    body: 'You approve the diagnosis and the price before we start any work.',
    icon: 'receipt_long',
    image: whyTransparent,
    alt: 'Customer reviewing a printed repair quote before work begins',
  },
];

export function WhyUs() {
  return (
    <section id='why' className='bg-brand-stone/30 py-20 md:py-28'>
      <div className='mx-auto max-w-6xl px-5 md:px-10'>
        <Reveal>
          <div className='max-w-3xl'>
            <SectionLabel>Why us</SectionLabel>
            <h2 className='mt-6 font-display text-[clamp(1.9rem,5vw,3.2rem)] font-extrabold leading-[1.02] tracking-[-0.025em] text-brand-espresso'>
              Why businesses and individuals trust Mike System Tech
            </h2>
          </div>
        </Reveal>

        <div className='mt-14 space-y-14 md:space-y-20'>
          {REASONS.map((r, i) => (
            <Reveal key={r.n} delay={40}>
              <article className='grid items-center gap-6 md:grid-cols-2 md:gap-12'>
                {/* {{IMAGE: workshop photo — soldering / motherboard repair}} */}
                <div
                  className={`relative aspect-[5/4] overflow-hidden rounded-[1.75rem] bg-brand-espresso ${i % 2 === 1 ? 'md:order-2' : ''}`}
                >
                  <Image
                    src={r.image}
                    sizes='(min-width: 768px) 45vw, 92vw'
                    alt={r.alt}
                    loading='lazy'
                    width={1280}
                    height={1024}
                    className='absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105'
                  />
                  <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-espresso/80 via-brand-espresso/10 to-transparent' />
                  <span className='pointer-events-none absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-brand-cream/90'>
                    <Icon
                      name={r.icon}
                      className='text-[22px] text-brand-espresso'
                    />
                  </span>
                  <span className='absolute bottom-5 left-6 font-display text-5xl font-extrabold text-brand-cream/15'>
                    {r.n}
                  </span>
                </div>
                <div className='min-w-0'>
                  <p className='font-sans text-[11px] uppercase tracking-[0.3em] text-brand-taupe'>
                    Reason {r.n}
                  </p>
                  <h3 className='mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-brand-espresso sm:text-3xl'>
                    {r.title}
                  </h3>
                  <p className='mt-4 max-w-lg font-sans text-[15px] leading-relaxed text-brand-taupe sm:text-base'>
                    {r.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  [
    'Bring it in or book a pickup',
    "Visit us at No 10 Oshitelu Street, Computer Village, Ikeja, or reach us on WhatsApp to arrange your laptop's drop-off.",
  ],
  [
    'Free diagnosis',
    "We run a full check and tell you exactly what's wrong, in plain English, not tech jargon.",
  ],
  [
    'You approve, we fix',
    'Nothing happens until you say go. Once approved, our engineers get to work.',
  ],
  [
    'Tested & handed back',
    'Every repair is tested before it leaves our hands. You walk away with a laptop that actually works.',
  ],
] as const;

export function Process() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir * Math.min(el.clientWidth * 0.8, 360),
      behavior: 'smooth',
    });
  };

  return (
    <section id='process' className='bg-brand-cream py-20 md:py-28'>
      <div className='mx-auto max-w-7xl px-5 md:px-10'>
        <Reveal>
          <div className='grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end'>
            <div>
              <SectionLabel>How it works</SectionLabel>
              <h2 className='mt-6 max-w-2xl font-display text-[clamp(1.9rem,5vw,3.2rem)] font-extrabold leading-[1.02] tracking-[-0.025em] text-brand-espresso'>
                From broken to fixed in 4 simple steps
              </h2>
            </div>
            <div className='flex items-center gap-2 md:justify-end'>
              <button
                type='button'
                onClick={() => scrollBy(-1)}
                aria-label='Previous step'
                className='grid h-11 w-11 place-items-center rounded-full border border-brand-stone text-brand-espresso transition-colors hover:border-brand-espresso hover:bg-brand-stone/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-espresso'
              >
                <Icon name='arrow_back' className='text-[20px]' />
              </button>
              <button
                type='button'
                onClick={() => scrollBy(1)}
                aria-label='Next step'
                className='grid h-11 w-11 place-items-center rounded-full border border-brand-stone text-brand-espresso transition-colors hover:border-brand-espresso hover:bg-brand-stone/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-espresso'
              >
                <Icon name='arrow_forward' className='text-[20px]' />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        className='mt-12 touch-pan-x overflow-x-auto overscroll-x-contain pb-4 [scrollbar-width:none] focus-visible:outline-none [&::-webkit-scrollbar]:hidden'
      >
        <ol className='mx-auto flex w-max snap-x snap-mandatory gap-4 px-5 md:px-10'>
          {STEPS.map(([title, body], i) => (
            <li key={title} className='snap-start'>
              <Reveal delay={i * 80}>
                <div className='flex h-full w-[76vw] max-w-[340px] flex-col rounded-3xl border border-brand-stone bg-brand-cream p-7 transition-colors duration-500 hover:border-brand-terracotta sm:w-[320px]'>
                  <div className='flex items-center gap-3'>
                    <span className='grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-espresso font-display text-sm font-bold text-brand-cream'>
                      {i + 1}
                    </span>
                    <span className='h-px flex-1 bg-brand-stone' />
                    <Icon
                      name='arrow_forward'
                      className='text-[18px] text-brand-terracotta'
                    />
                  </div>
                  <h3 className='mt-6 font-display text-xl font-bold leading-snug tracking-tight text-brand-espresso'>
                    {title}
                  </h3>
                  <p className='mt-3 font-sans text-sm leading-relaxed text-brand-taupe'>
                    {body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
