'use client';

import React from 'react';
import Animate from '@/components/Animate';

const VALUE_PROPS = [
  {
    title: 'Seconds, Not Days',
    description:
      'Traditional cross-border wires take 2–5 business days. Apogee settles in under 30 seconds, end to end.',
  },
  {
    title: 'Fully Auditable',
    description:
      'Every transaction produces an immutable audit trail — from lock to redemption — visible to both counterparties.',
  },
  {
    title: 'Built for Cross-Border',
    description:
      'Purpose-built for multi-currency corridors. No correspondent banking chains, no intermediary delays.',
  },
  {
    title: 'API-First Infrastructure',
    description:
      'Integrate directly into your treasury stack. RESTful APIs, webhooks, and SDKs — deploy in days, not quarters.',
  },
];

export default function WhyThisMatters() {
  return (
    <section className="relative w-full py-20 sm:py-28 md:py-32">
      <div className="w-full max-w-[1800px] mx-auto px-5 sm:px-8 md:px-[82px]">
        {/* Section header */}
        <Animate delay={0} direction="up">
          <p className="text-white/40 text-[12px] sm:text-[13px] font-[450] leading-[13px] tracking-[0.15em] uppercase mb-4">
            Why It Matters
          </p>
        </Animate>
        <Animate delay={100} direction="up">
          <h2 className="text-white text-[28px] sm:text-[36px] md:text-[44px] font-normal leading-[1.05] max-w-[560px] mb-14 sm:mb-20">
            Infrastructure that moves at the speed of capital
          </h2>
        </Animate>

        {/* Value cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {VALUE_PROPS.map((item, i) => (
            <Animate key={item.title} delay={200 + i * 100} direction="up">
              <div className="rounded-[16px] sm:rounded-[20px] bg-[rgba(17,16,15,0.25)] backdrop-blur-[12px] p-5 sm:p-7 h-full flex flex-col">
                {/* Accent line */}
                <div className="w-8 h-px bg-white/20 mb-6 sm:mb-8" />

                {/* Title */}
                <h3 className="text-white text-[17px] sm:text-[19px] font-[450] leading-[1.25] mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-white/50 text-[13px] sm:text-[14px] font-[450] leading-[1.6]">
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
