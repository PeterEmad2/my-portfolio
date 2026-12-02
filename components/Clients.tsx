"use client";

import Image from "next/image";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import { testimonials } from "@/data";

const Clients = () => {
  return (
    <div className="py-20 w-full" id="testimonials">
      <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl text-center leading-tight">
        Kind words from <br className="sm:hidden" />
        <span className="text-purple">Satisfied clients</span>
      </h1>

      <div className="flex flex-col items-center mt-10 px-4 md:px-10">
        {testimonials.length === 1 ? (
          <div className="w-full max-w-3xl mx-auto">
            <blockquote
              className="relative rounded-2xl border border-slate-800 p-8 md:p-12 shadow-xl"
              style={{
                background: "rgb(4,7,29)",
                backgroundImage:
                  "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
              }}
            >
              <span
                aria-hidden="true"
                className="text-5xl font-serif text-purple/40 leading-none select-none block mb-4"
              >
                &ldquo;
              </span>
              <p className="text-base md:text-xl leading-relaxed text-white font-normal">
                {testimonials[0].quote}
              </p>
              <div className="mt-8 flex items-center gap-3">
                <Image
                  src="/Bakr.png"
                  alt={testimonials[0].name}
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full object-cover border border-white/10"
                />
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-white">
                    {testimonials[0].name}
                  </span>
                  <span className="text-sm text-white/70 font-normal">
                    {testimonials[0].title}
                  </span>
                </div>
              </div>
            </blockquote>
          </div>
        ) : (
          <div className="w-full overflow-hidden">
            <InfiniteMovingCards
              items={testimonials}
              direction="right"
              speed="slow"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Clients;
