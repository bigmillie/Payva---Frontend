"use client";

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
import {
  appStoreLink,
  bankOfCanadaRegistryLink,
  fintracRegistryLink,
  playStoreLink,
} from "@/utils/routes";

const registrations = [
  { label: "FINTRAC-registered MSB", href: fintracRegistryLink },
  {
    label: "Registered with the Bank of Canada",
    href: bankOfCanadaRegistryLink,
  },
];

const HomeHero = () => {
  return (
    <section
      id="exchange-calculator"
      className="relative overflow-hidden bg-[linear-gradient(100deg,#0e2136_0%,#0c3643_50%,#064f52_100%)] pt-[112px] text-white md:pt-[124px] xl:min-h-[800px] xl:pt-0"
    >
      {/* Corridor map: a band under the header on smaller screens, the
          whole hero background from xl up. */}
      <div className="relative h-[400px] overflow-hidden xl:absolute xl:inset-0 xl:h-auto">
        <div className="hero-map-frame absolute left-1/2 top-[-90px] aspect-[1440/800] w-[1130px]">
          <CorridorMap />
        </div>
      </div>

      <motion.div
        className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 pb-16 pt-2 md:px-12 xl:flex-row xl:items-start xl:justify-between xl:pb-10 xl:pl-12 xl:pr-11 xl:pt-[172px]"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
      >
        {/* LEFT SIDE */}
        <motion.div
          className="flex max-w-[430px] flex-col gap-[22px] xl:max-w-[400px] min-[1440px]:max-w-[430px]"
          variants={containerVariants}
        >
          <motion.h1
            variants={fadeInUp}
            className="text-[40px] font-bold leading-[1.06] tracking-[-0.02em] text-[#e6fbf8] md:text-[54px] md:leading-[1.04]"
          >
            Move Your Money as <em className="text-[#5acac6]">Easily</em> as
            You&nbsp;Want
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-base leading-[1.55] md:text-lg"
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
            className="flex max-w-[352px] flex-col gap-2.5"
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
            <div className="hidden items-center gap-3.5 rounded-[14px] border border-[#45616c] bg-[#263f4e] p-3 lg:flex">
              <Image
                src="/assets/qr/get-app.svg"
                alt="QR code to download the Payva app"
                width={92}
                height={92}
                className="size-[92px] shrink-0 rounded-md bg-white p-1"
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
          variants={imageVariants}
          className="relative z-20 flex w-full flex-col gap-3.5 md:max-w-[480px] xl:w-[356px] xl:flex-none"
        >
          <CurrencyConverter />
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 rounded-[20px] border border-[#3f7478] bg-[#1d555b] px-3 py-2.5 text-[13px] font-semibold">
            {registrations.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                {label}
              </a>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HomeHero;
