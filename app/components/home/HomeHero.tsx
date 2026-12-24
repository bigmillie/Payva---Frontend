"use client";

import { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import CurrencyConverter from "../CurrencyConverter";
import CorridorMap from "./CorridorMap";
import {
  sectionVariants,
  containerVariants,
  fadeInUp,
  imageVariants,
} from "@/utils/lib/variants";
import { appStoreLink, playStoreLink } from "@/utils/routes";
import RegulatorBadge from "../commons/RegulatorBadge";

// Corridor area on the 1440 × 800 map canvas: the three pills span
// x 566–1018 and the routes centre on y ≈ 364.
const CORRIDOR_LEFT = 566;
const CORRIDOR_WIDTH = 452;
const CORRIDOR_MID_Y = 364;

const HomeHero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const calcRef = useRef<HTMLDivElement>(null);

  // From xl up the map is the hero background. Fit Canada, the UK and
  // Nigeria into the gap between the text and the calculator, whatever the
  // screen width, and hand the result to CSS (see .hero-map-* in globals).
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    const calc = calcRef.current;
    if (!section || !text || !calc) return;

    const place = () => {
      if (window.innerWidth < 1280) return;
      const gapLeft = text.offsetLeft + text.offsetWidth;
      const gapRight = calc.offsetLeft;
      const scale = Math.min(
        1.1,
        Math.max(0.6, (gapRight - gapLeft - 64) / CORRIDOR_WIDTH),
      );
      const x =
        (gapLeft + gapRight) / 2 - (CORRIDOR_LEFT + CORRIDOR_WIDTH / 2) * scale;
      const y = 420 - CORRIDOR_MID_Y * scale;
      section.style.setProperty("--map-s", String(scale));
      section.style.setProperty("--map-x", `${x}px`);
      section.style.setProperty("--map-y", `${y}px`);
    };

    place();
    const observer = new ResizeObserver(place);
    observer.observe(section);
    observer.observe(text);
    observer.observe(calc);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="exchange-calculator"
      className="relative overflow-hidden bg-[linear-gradient(100deg,#0e2136_0%,#0c3643_50%,#064f52_100%)] pt-[112px] text-white md:pt-[124px] xl:min-h-[800px] xl:pt-0"
    >
      {/* Corridor map: a band under the header on smaller screens, the
          whole hero background from xl up. */}
      <div className="relative h-[400px] overflow-hidden xl:absolute xl:inset-0 xl:h-auto">
        <div className="hero-map-tile absolute inset-0 hidden [mask-image:linear-gradient(90deg,rgba(0,0,0,.35)_0%,#000_45%)] xl:block" />
        <div className="hero-map-frame absolute left-1/2 top-[-90px] aspect-[1440/800] w-[1130px]">
          <CorridorMap />
        </div>
      </div>

      <motion.div
        className="relative flex w-full flex-col gap-10 px-6 pb-16 pt-2 md:px-12 xl:flex-row xl:items-start xl:justify-between xl:pb-16 xl:px-12 xl:pt-[176px] 4xl:px-[60px]"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
      >
        {/* LEFT SIDE */}
        <motion.div
          ref={textRef}
          className="flex max-w-[430px] flex-col gap-[22px] xl:max-w-[460px] 2xl:max-w-[600px] 3xl:max-w-[768px]"
          variants={containerVariants}
        >
          <motion.h1
            variants={fadeInUp}
            className="text-[40px] font-bold leading-[1.06] tracking-[-0.02em] text-[#e6fbf8] md:text-[54px] md:leading-[1.04] 2xl:text-6xl 2xl:leading-[1.02]"
          >
            Move Your Money as <em className="text-[#5acac6]">Easily</em> as
            You&nbsp;Want
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-base leading-[1.55] md:text-lg 2xl:text-xl 2xl:leading-8"
          >
            Make fast cross-border payments with ease. Send and receive funds,
            pay bills in Nigeria and tuition fees abroad&#8288;—all on the go
            with the Payva app.
          </motion.p>

          <motion.p variants={fadeInUp} className="text-base text-[#c3d3d8]">
            The Payva app is live.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex max-w-[352px] flex-col gap-2.5 2xl:max-w-[408px]"
          >
            <div className="grid grid-cols-2 gap-2">
              <Link href={playStoreLink} target="_blank">
                <Image
                  src="/google-play.png"
                  width={200}
                  height={60}
                  alt="Get it on Google Play"
                  className="block h-auto w-full rounded-[9px]"
                />
              </Link>
              <Link href={appStoreLink} target="_blank">
                <Image
                  src="/apple-store.png"
                  width={200}
                  height={60}
                  alt="Download on the App Store"
                  className="block h-auto w-full rounded-[9px]"
                />
              </Link>
            </div>

            {/* Laptop visitors scan to hand off to their phone. */}
            <div className="hidden items-center gap-3.5 rounded-[14px] border border-[#45616c] bg-[#263f4e] p-3 lg:flex 2xl:gap-4 2xl:p-4">
              <Image
                src="/assets/qr/get-app.svg"
                alt="QR code to download the Payva app"
                width={92}
                height={92}
                className="size-[92px] shrink-0 rounded-md bg-white p-1 2xl:size-28 2xl:rounded-lg 2xl:p-1.5"
                unoptimized
              />
              <div className="flex flex-col gap-1">
                <p className="text-base font-semibold">Scan to get the app</p>
                <p className="text-sm leading-[1.4] text-[#c3d3d8]">
                  On a laptop? Point your phone&rsquo;s camera at the code to
                  download Payva.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          ref={calcRef}
          variants={imageVariants}
          className="relative z-20 flex w-full flex-col gap-3.5 md:max-w-[480px] xl:w-[356px] xl:flex-none 2xl:w-[440px] 2xl:max-w-none 4xl:w-[512px]"
        >
          <CurrencyConverter />
          <RegulatorBadge className="self-center xl:w-max xl:flex-nowrap xl:self-end" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HomeHero;
