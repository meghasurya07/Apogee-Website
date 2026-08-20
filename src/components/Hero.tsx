'use client';

import React from 'react';
import Nav from '@/components/Nav';
import Animate from '@/components/Animate';
import SettlementCard from '@/components/SettlementCard';

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Content wrapper */}
      <div className="relative z-10 h-full flex flex-col">
        <Nav />

        <div className="flex-1 flex items-center py-8">
          <div className="w-full max-w-[1800px] mx-auto px-5 sm:px-8 md:px-[82px] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 lg:gap-12">
            {/* Copy block (left column) */}
            <div className="max-w-[593px]">
              <Animate delay={300} direction="up">
                <h1 className="text-white text-[36px] sm:text-[52px] md:text-[64px] lg:text-[72px] font-normal leading-[0.95] mb-5 sm:mb-8">
                  Instant Cross-Border Settlement Infrastructure
                </h1>
              </Animate>

              <Animate delay={500} direction="up">
                <p className="text-white/80 text-[16px] sm:text-[18px] md:text-[20px] font-[450] leading-[1.3] max-w-[370px] mb-7 sm:mb-10">
                  Move millions globally in seconds using bank-backed tokenized payments. Secure, auditable, and built for institutions.
                </p>
              </Animate>

              <Animate delay={700} direction="up">
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  <button className="h-[46px] sm:h-[51px] px-5 sm:px-[27px] bg-[#E9E9E9] rounded-[12px] text-[#0A0707] text-[14px] sm:text-[15.5px] font-[450] leading-[15.5px] transition-opacity hover:opacity-90">
                    Book a Call
                  </button>
                  <button className="h-[46px] sm:h-[51px] px-5 sm:px-[27px] rounded-[12px] border border-white text-white text-[14px] sm:text-[15.5px] font-[450] leading-[15.5px] transition-opacity hover:opacity-80">
                    Request Access
                  </button>
                </div>
              </Animate>
            </div>

            {/* Settlement card (right column) */}
            <SettlementCard />
          </div>
        </div>
      </div>
    </section>
  );
}
