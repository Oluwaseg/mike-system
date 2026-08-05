'use client';

import heroBench from '@/assets/hero-bench.jpg?w=1024&format=webp';
import Image from 'next/image';
import { MouseEvent, useCallback } from 'react';
import { Icon, Reveal, SectionLabel, WHATSAPP } from './primitives';

export function Nav() {
  const scrollToSection = useCallback(
    (sectionId: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      const target = document.getElementById(sectionId);
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth' });
    },
    []
  );

  return (
    <header className='absolute inset-x-0 top-0 z-40'>
      <div className='mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-5 sm:flex sm:justify-between md:px-10'>
        <a
          href='#top'
          onClick={scrollToSection('top')}
          className='flex min-w-0 items-center gap-3'
        >
          <span className='grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-espresso text-brand-cream'>
            <Icon name='memory' className='text-[20px]' />
          </span>
          <span className='min-w-0'>
            <span className='block truncate font-display text-[15px] font-extrabold leading-none tracking-tight text-brand-espresso'>
              Mike System Tech
            </span>
            <span className='block truncate font-sans text-[10px] uppercase tracking-[0.22em] text-brand-taupe'>
              &amp; IT Solution
            </span>
          </span>
        </a>
        <nav className='hidden items-center gap-8 font-sans text-sm text-brand-taupe lg:flex'>
          <a
            className='transition-colors hover:text-brand-espresso'
            href='#services'
            onClick={scrollToSection('services')}
          >
            Services
          </a>
          <a
            className='transition-colors hover:text-brand-espresso'
            href='#why'
            onClick={scrollToSection('why')}
          >
            Why us
          </a>
          <a
            className='transition-colors hover:text-brand-espresso'
            href='#process'
            onClick={scrollToSection('process')}
          >
            Process
          </a>
          <a
            className='transition-colors hover:text-brand-espresso'
            href='#founder'
            onClick={scrollToSection('founder')}
          >
            The engineer
          </a>
        </nav>
        <a
          href={WHATSAPP}
          target='_blank'
          rel='noreferrer'
          className='inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-espresso px-4 py-2.5 font-sans text-sm font-medium text-brand-cream transition-transform duration-300 hover:-translate-y-0.5 hover:bg-brand-terracotta hover:text-brand-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-terracotta'
        >
          <Icon name='chat' className='text-[18px]' />
          <span className='hidden sm:inline'>WhatsApp</span>
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section
      id='top'
      className='relative overflow-hidden bg-brand-cream pt-28 md:pt-32'
    >
      <div className='mx-auto grid max-w-7xl items-end gap-12 px-5 pb-16 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24'>
        <div className='max-w-2xl'>
          <Reveal>
            <SectionLabel>
              Computer Village, Ikeja&apos;s laptop clinic
            </SectionLabel>
          </Reveal>
          <Reveal delay={90}>
            <h1 className='mt-6 font-display text-[clamp(2.6rem,8vw,5.2rem)] font-extrabold leading-[0.94] tracking-[-0.03em] text-brand-espresso'>
              Your laptop.
              <br />
              Fixed right.
              <br />
              <span className='relative inline-block'>
                The first time.
                <span className='absolute inset-x-0 -bottom-1 h-[6px] bg-brand-terracotta' />
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className='mt-7 max-w-xl font-sans text-base leading-relaxed text-brand-taupe sm:text-lg'>
              Diagnosis, repair, data recovery and virus removal, handled by an
              engineer, not a guy with a screwdriver. Based right inside
              Computer Village, Ikeja.
            </p>
          </Reveal>
          <Reveal delay={230}>
            <div className='mt-9 flex flex-col gap-3 sm:flex-row sm:items-center'>
              <a
                href={WHATSAPP}
                target='_blank'
                rel='noreferrer'
                className='group inline-flex items-center justify-center gap-2 rounded-full bg-brand-terracotta px-7 py-4 font-sans text-[15px] font-semibold text-brand-espresso transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-16px_#344e41] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-espresso'
              >
                Chat on WhatsApp now
                <Icon
                  name='arrow_outward'
                  className='text-[19px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                />
              </a>
              <a
                href='tel:09151147804'
                className='inline-flex items-center justify-center gap-2 rounded-full border border-brand-stone px-7 py-4 font-sans text-[15px] font-semibold text-brand-espresso transition-colors duration-300 hover:border-brand-espresso hover:bg-brand-stone/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-espresso'
              >
                <Icon name='call' className='text-[19px]' />
                Call 09151147804
              </a>
            </div>
          </Reveal>
          <Reveal delay={300}>
            <ul className='mt-10 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-brand-stone pt-6 font-sans text-[13px] text-brand-taupe sm:grid-cols-2'>
              {(
                [
                  ['engineering', 'Engineer-led'],
                  ['schedule', 'Same-day diagnosis'],
                  ['hard_drive', 'Data recovery specialists'],
                  ['location_on', 'Located in Computer Village'],
                ] as const
              ).map(([icon, label]) => (
                <li key={label} className='flex min-w-0 items-center gap-2'>
                  <Icon
                    name={icon}
                    className='shrink-0 text-[17px] text-brand-terracotta'
                  />
                  <span className='truncate'>{label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Asymmetric visual column — floating overlapping cards */}
        {/* {{IMAGE: gloved hands working on a laptop motherboard, warm tungsten lighting}} */}
        <Reveal delay={200} className='relative'>
          <div className='relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none'>
            <div className='grain absolute inset-0 overflow-hidden rounded-[2rem] bg-brand-espresso'>
              <Image
                src={heroBench}
                sizes='(min-width: 1024px) 45vw, 90vw'
                alt="Engineer in gloves repairing a laptop motherboard at Mike System Tech's workbench"
                width={1024}
                height={1280}
                fetchPriority='high'
                loading='eager'
                className='absolute inset-0 h-full w-full object-cover'
              />
              <div className='absolute inset-0 bg-gradient-to-t from-brand-espresso via-brand-espresso/25 to-transparent' />
              <div className='absolute inset-4 rounded-[1.5rem] border border-brand-stone/25' />
              <span className='absolute bottom-6 left-8 font-sans text-[11px] uppercase tracking-[0.3em] text-brand-stone'>
                Bench 01 / diagnostics
              </span>
            </div>
            <div className='absolute -left-4 bottom-10 w-52 rounded-2xl border border-brand-stone bg-brand-cream p-4 shadow-[0_24px_50px_-30px_#344e41] sm:-left-8'>
              <Icon
                name='verified'
                className='text-[22px] text-brand-terracotta'
              />
              <p className='mt-2 font-display text-sm font-bold leading-snug text-brand-espresso'>
                Tested before it leaves our hands.
              </p>
            </div>
            <div className='absolute -right-2 top-8 w-44 rounded-2xl bg-brand-terracotta p-4 sm:-right-6'>
              <Icon
                name='troubleshoot'
                className='text-[22px] text-brand-espresso'
              />
              <p className='mt-2 font-display text-sm font-bold leading-snug text-brand-espresso'>
                We don&apos;t guess. We test.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className='overflow-hidden border-y border-brand-stone bg-brand-stone/30 py-3'>
        <div className='flex w-max animate-marquee gap-10 font-sans text-[11px] uppercase tracking-[0.3em] text-brand-taupe'>
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className='flex gap-10'>
              {[
                'Laptop diagnosis',
                'Data recovery',
                'Virus removal',
                'Troubleshooting',
                'Laptop sales',
                'No 10 Oshitelu Street',
              ].map((t) => (
                <span key={t} className='flex items-center gap-10'>
                  {t}
                  <span className='h-1 w-1 rounded-full bg-brand-terracotta' />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROBLEMS = [
  'Freezing, crashing, or taking forever to boot',
  "Blue screen, black screen, or won't power on at all",
  'A virus that keeps coming back no matter what you do',
  'You deleted (or lost) files you desperately need back',
  "You're about to buy a laptop and don't know who to trust",
];

export function Problem() {
  return (
    <section className='relative overflow-hidden bg-brand-espresso py-20 md:py-28'>
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 opacity-[0.18]'
        style={{
          backgroundImage:
            'linear-gradient(115deg, transparent 48%, #dad7cd 48.4%, transparent 49%), linear-gradient(72deg, transparent 60%, #a3b18a 60.3%, transparent 61%), linear-gradient(96deg, transparent 30%, #a3b18a 30.2%, transparent 31%)',
        }}
      />
      <div className='relative mx-auto max-w-3xl px-5 text-center md:px-10'>
        <Reveal>
          <p className='font-sans text-[11px] uppercase tracking-[0.3em] text-brand-terracotta'>
            Sound familiar?
          </p>
          <h2 className='mt-5 font-display text-[clamp(2rem,5.5vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-brand-cream'>
            Is your laptop doing any of this?
          </h2>
        </Reveal>
        <ul className='mx-auto mt-10 max-w-xl space-y-px text-left'>
          {PROBLEMS.map((p, i) => (
            <Reveal as='li' key={p} delay={i * 70}>
              <span className='flex items-start gap-3 border-b border-brand-taupe/40 py-4 font-sans text-[15px] leading-snug text-brand-stone sm:text-base'>
                <Icon
                  name='report'
                  className='mt-0.5 shrink-0 text-[19px] text-brand-terracotta'
                />
                {p}
              </span>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={120}>
          <p className='mx-auto mt-10 max-w-xl font-display text-lg font-semibold leading-snug text-brand-cream sm:text-xl'>
            Every day your laptop is down is a day of lost work, lost income, or
            lost deadlines.
            <span className='text-brand-terracotta'>
              {' '}
              Most repair shops guess. We diagnose.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
