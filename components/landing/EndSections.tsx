'use client';

import { MouseEvent, useCallback } from 'react';
import { Icon, Reveal, WHATSAPP } from './primitives';

export function Founder() {
  return (
    <section id='founder' className='bg-brand-espresso py-20 md:py-28'>
      <div className='mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16 md:px-10'>
        <Reveal>
          {/* {{IMAGE: portrait of Engr. Michael Gbadebo, circular crop}} */}
          <div className='relative mx-auto h-56 w-56 shrink-0 sm:h-72 sm:w-72'>
            <div className='absolute inset-0 rounded-full border border-brand-taupe/50' />
            <div className='absolute inset-3 grid place-items-center overflow-hidden rounded-full bg-brand-stone/20'>
              <Icon name='person' className='text-[86px] text-brand-stone/70' />
            </div>
            <span className='absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-terracotta px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-espresso'>
              CEO
            </span>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className='text-brand-cream'>
            <span className='inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.28em] text-brand-stone'>
              <span className='h-px w-8 bg-brand-terracotta' />
              Meet the engineer
            </span>
            <h2 className='mt-6 font-display text-[clamp(1.9rem,5vw,3.2rem)] font-extrabold leading-[1.02] tracking-[-0.025em]'>
              Led by Engr. Michael Gbadebo, CEO
            </h2>
            {/* {{PLACEHOLDER: 2-3 sentence founder bio — background, specialisation, certifications}} */}
            <p className='mt-5 max-w-xl font-sans text-[15px] leading-relaxed text-brand-stone sm:text-base'>
              Every laptop that comes through the workshop passes across his
              bench discipline: diagnose first, protect the data, then repair.
              That standard is why clients across Ikeja bring their machines
              here instead of gambling on the next shop down the street.
            </p>
            <p className='mt-8 font-display text-2xl font-extrabold italic text-brand-terracotta'>
              Michael Gbadebo
            </p>
            <p className='font-sans text-xs uppercase tracking-[0.25em] text-brand-taupe'>
              Founder &amp; Lead Engineer
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const GROUPS = [
  ['school', 'Students'],
  ['laptop_chromebook', 'Freelancers'],
  ['home_work', 'Remote workers'],
  ['storefront', 'Small businesses'],
  ['badge', 'Corporate staff'],
] as const;

export function TrustStrip() {
  return (
    <section className='bg-brand-cream py-16 md:py-24'>
      <div className='mx-auto max-w-5xl px-5 text-center md:px-10'>
        <Reveal>
          <h2 className='font-display text-[clamp(1.7rem,4.5vw,2.6rem)] font-extrabold leading-tight tracking-[-0.02em] text-brand-espresso'>
            Don&apos;t just take our word for it
          </h2>
          {/* {{PLACEHOLDER: replace with 3-5 real client testimonials when available}} */}
          <p className='mx-auto mt-4 max-w-xl font-sans text-[15px] leading-relaxed text-brand-taupe'>
            Trusted by students, freelancers, remote workers and small
            businesses across Ikeja who can&apos;t afford laptop downtime.
          </p>
        </Reveal>
        <ul className='mt-10 flex flex-wrap justify-center gap-3'>
          {GROUPS.map(([icon, label], i) => (
            <Reveal as='li' key={label} delay={i * 60}>
              <span className='inline-flex items-center gap-2 rounded-full border border-brand-stone bg-brand-stone/25 px-5 py-3 font-sans text-sm text-brand-espresso'>
                <Icon name={icon} className='text-[18px] text-brand-taupe' />
                {label}
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Guarantee() {
  return (
    <section className='bg-brand-terracotta py-16 md:py-20'>
      <div className='mx-auto grid max-w-5xl items-center gap-6 px-5 text-center md:grid-cols-[auto_minmax(0,1fr)] md:px-10 md:text-left'>
        <Reveal>
          <span className='mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-espresso md:mx-0'>
            <Icon
              name='verified_user'
              className='text-[30px] text-brand-terracotta'
            />
          </span>
        </Reveal>
        <Reveal delay={80}>
          <div>
            <h2 className='font-display text-[clamp(1.7rem,4.5vw,2.8rem)] font-extrabold leading-tight tracking-[-0.02em] text-brand-espresso'>
              Fixed right, or we make it right
            </h2>
            {/* {{PLACEHOLDER: state the actual guarantee window, e.g. "same issue within X days"}} */}
            <p className='mt-3 max-w-2xl font-sans text-[15px] leading-relaxed text-brand-espresso/80'>
              If the same issue returns after a repair, bring it back and we
              take another look. No paying twice for a repair that didn&apos;t
              last.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const CONTACT = [
  [
    'location_on',
    'Location',
    'No 10 Oshitelu Street, Computer Village, Ikeja',
    '',
  ],
  ['call', 'Call', '09151147804 / 08132366084', 'tel:09151147804'],
  ['mail', 'Email', 'mchaelson@gmail.com', 'mailto:mchaelson@gmail.com'],
] as const;

export function FinalCta() {
  return (
    <section
      id='contact'
      className='grain relative overflow-hidden bg-brand-espresso py-20 md:py-28'
    >
      <div className='relative mx-auto max-w-4xl px-5 text-center md:px-10'>
        <Reveal>
          <h2 className='font-display text-[clamp(2rem,6vw,4rem)] font-extrabold leading-[1] tracking-[-0.03em] text-brand-cream'>
            Stop fighting your laptop.
            <br />
            Let&apos;s fix it.
          </h2>
          <p className='mx-auto mt-5 max-w-lg font-sans text-[15px] leading-relaxed text-brand-stone sm:text-base'>
            Free diagnosis. No pressure. Just tell us what&apos;s wrong.
          </p>
          <a
            href={WHATSAPP}
            target='_blank'
            rel='noreferrer'
            className='group mt-9 inline-flex items-center justify-center gap-2 rounded-full bg-brand-terracotta px-8 py-4 font-sans text-[15px] font-semibold text-brand-espresso transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cream'
          >
            Chat with us on WhatsApp
            <Icon
              name='arrow_outward'
              className='text-[19px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
            />
          </a>
        </Reveal>

        <dl className='mt-14 grid gap-px overflow-hidden rounded-2xl border border-brand-taupe/40 text-left sm:grid-cols-3'>
          {CONTACT.map(([icon, label, value, href], i) => (
            <Reveal key={label} delay={i * 70}>
              <div className='h-full border-brand-taupe/40 p-6 sm:border-r sm:last:border-r-0'>
                <dt className='flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.25em] text-brand-taupe'>
                  <Icon
                    name={icon}
                    className='text-[17px] text-brand-terracotta'
                  />
                  {label}
                </dt>
                <dd className='mt-2 font-sans text-sm leading-relaxed text-brand-cream'>
                  {href ? (
                    <a
                      className='transition-colors hover:text-brand-terracotta'
                      href={href}
                    >
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Footer() {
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
    <footer className='border-t border-brand-taupe/30 bg-brand-espresso pb-10 pt-12'>
      <div className='mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:px-10'>
        <div className='min-w-0'>
          <p className='font-display text-lg font-extrabold tracking-tight text-brand-cream'>
            Mike System Tech &amp; IT Solution
          </p>
          <p className='mt-3 max-w-md font-sans text-sm leading-relaxed text-brand-taupe'>
            Computer Village, Ikeja&apos;s laptop diagnosis, repair, data
            recovery and antivirus specialists.
          </p>
        </div>
        <nav
          aria-label='Footer'
          className='flex flex-wrap gap-x-6 gap-y-3 font-sans text-sm text-brand-stone md:justify-end'
        >
          <a
            className='transition-colors hover:text-brand-terracotta'
            href='#services'
            onClick={scrollToSection('services')}
          >
            Services
          </a>
          <a
            className='transition-colors hover:text-brand-terracotta'
            href='#founder'
            onClick={scrollToSection('founder')}
          >
            About
          </a>
          <a
            className='transition-colors hover:text-brand-terracotta'
            href='#contact'
            onClick={scrollToSection('contact')}
          >
            Contact
          </a>
          <a
            className='transition-colors hover:text-brand-terracotta'
            href={WHATSAPP}
            target='_blank'
            rel='noreferrer'
          >
            WhatsApp
          </a>
        </nav>
      </div>
      <p className='mx-auto mt-10 max-w-7xl px-5 font-sans text-xs text-brand-taupe md:px-10'>
        © {new Date().getFullYear()} Mike System Tech &amp; IT Solution. All
        rights reserved.
      </p>
    </footer>
  );
}

export function StickyWhatsApp() {
  return (
    <a
      href={WHATSAPP}
      target='_blank'
      rel='noreferrer'
      aria-label='Chat with Mike System Tech on WhatsApp'
      className='fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-brand-terracotta px-5 py-3.5 font-sans text-sm font-semibold text-brand-espresso shadow-[0_18px_40px_-18px_#344e41] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-espresso'
    >
      <Icon name='chat' className='text-[19px]' />
      <span className='hidden sm:inline'>Chat with us</span>
    </a>
  );
}
