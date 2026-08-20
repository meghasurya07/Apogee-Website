'use client';

import React from 'react';
import Animate from '@/components/Animate';

const STEPS = [
  {
    step: '01',
    title: 'Funds Locked',
    description: 'Originating bank locks funds in a segregated account.',
  },
  {
    step: '02',
    title: 'Tokens Issued',
    description: 'Equivalent tokens are issued 1:1 and recorded on a shared ledger.',
  },
  {
    step: '03',
    title: 'Instant Transfer',
    description: 'Tokens move across institutions in seconds on the settlement network.',
  },
  {
    step: '04',
    title: 'Tokens Redeemed',
    description: 'Receiving bank redeems tokens and releases local currency.',
  },
  {
    step: '05',
    title: 'Settlement Complete',
    description: 'Funds are credited with full audit visibility and real-time confirmation.',
  },
];

export default function HowItWorks() {
  return (
    <section className="relative w-full py-20 sm:py-28 md:py-32">
      <div className="w-full max-w-[1800px] mx-auto px-5 sm:px-8 md:px-[82px]">
        {/* Section header */}
        <Animate delay={0} direction="up">
          <p className="text-white/40 text-[12px] sm:text-[13px] font-[450] leading-[13px] tracking-[0.15em] uppercase mb-4">
            Settlement Flow
          </p>
        </Animate>
        <Animate delay={100} direction="up">
          <h2 className="text-white text-[28px] sm:text-[36px] md:text-[44px] font-normal leading-[1.05] max-w-[520px] mb-14 sm:mb-20">
            Five steps. Seconds, not days.
          </h2>
        </Animate>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {STEPS.map((item, i) => (
            <Animate key={item.step} delay={200 + i * 100} direction="up">
              <div className="relative rounded-[16px] sm:rounded-[20px] bg-[rgba(17,16,15,0.5)] backdrop-blur-[20px] p-5 sm:p-6 h-full flex flex-col">
                {/* Step number */}
                <span className="text-white/20 text-[40px] sm:text-[48px] font-normal leading-[1] mb-4 sm:mb-5">
                  {item.step}
                </span>

                {/* Connector line on desktop */}
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-[10px] w-[20px] h-px bg-white/10" />
                )}

                {/* Title */}
                <h3 className="text-white text-[16px] sm:text-[18px] font-[450] leading-[1.2] mb-2">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-white/70 text-[13px] sm:text-[14px] font-[450] leading-[1.5]">
                  {item.description}
                </p>
              </div>
            </Animate>
          ))}
        </div>
      </div>
    </section>
  );
}
