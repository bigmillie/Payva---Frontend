import Image from "next/image";
import Link from "next/link";
import { quickLinks } from "@/utils/contents/Footer.Content";

const iconProps = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const socials = [
  {
    label: "Payva on Facebook",
    href: "https://www.facebook.com/profile.php?id=61589752765840",
    icon: (
      <svg width="18" height="18" {...iconProps}>
        <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6v3.5h3V21h3.5v-7.5h3L16 10h-3.5V7a1 1 0 0 1 1-1H15z" />
      </svg>
    ),
  },
  {
    label: "Payva on Instagram",
    href: "https://www.instagram.com/getpayva_?igsh=MWZycXhyOG8yOHkzYQ==",
    icon: (
      <svg width="18" height="18" {...iconProps}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </svg>
    ),
  },
  {
    label: "Payva on X",
    href: "https://x.com/payvapayment?s=11",
    icon: (
      <svg width="17" height="17" {...iconProps}>
        <path d="M4 4h4.5L20 20h-4.5z" />
        <path d="M4 20l6.8-6.8" />
        <path d="M20 4l-6.8 6.8" />
      </svg>
    ),
  },
  {
    label: "Payva on TikTok",
    href: "https://www.tiktok.com/@getpayva_?is_from_webapp=1&sender_device=pc",
    icon: (
      <svg width="18" height="18" {...iconProps}>
        <path d="M14 3v12a4 4 0 1 1-4-4" />
        <path d="M14 3c.6 3 2.7 5 6 5" />
      </svg>
    ),
  },
  {
    label: "Payva on LinkedIn",
    href: "https://www.linkedin.com/company/payvapayment/",
    icon: (
      <svg width="18" height="18" {...iconProps}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 11v6" />
        <path d="M8 7.5v.01" />
        <path d="M12 17v-6" />
        <path d="M12 13.5a2.5 2.5 0 0 1 5 0V17" />
      </svg>
    ),
  },
];

const badgeIconProps = { ...iconProps, stroke: "#6FD0C3", strokeWidth: 2 };

const registrations = [
  {
    label: "FINTRAC-registered MSB · C100000757",
    icon: (
      <svg width="16" height="16" {...badgeIconProps}>
        <path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    label: "Bank of Canada registered PSP",
    icon: (
      <svg width="16" height="16" {...badgeIconProps}>
        <path d="M3 10l9-6 9 6" />
        <path d="M5 10v8" />
        <path d="M10 10v8" />
        <path d="M14 10v8" />
        <path d="M19 10v8" />
        <path d="M3 20h18" />
      </svg>
    ),
  },
];

const Divider = ({ className = "" }: { className?: string }) => (
  <div className={`h-px bg-white/12 ${className}`} />
);

const Footer = () => {
  return (
    <div className="bg-white px-4 pb-4 lg:px-8 lg:pb-8 font-famil">
      <footer className="flex flex-col rounded-3xl lg:rounded-[28px] px-6 pt-9 pb-7 lg:px-20 lg:pt-16 lg:pb-10 text-white bg-[linear-gradient(160deg,#0F2238_0%,#17344A_55%,#1E4F57_100%)] lg:bg-[linear-gradient(110deg,#0F2238_0%,#17344A_55%,#1E4F57_100%)]">
        {/* Brand + link columns */}
        <div className="grid lg:grid-cols-[minmax(0,1.7fr)_repeat(4,minmax(0,1fr))] lg:gap-12">
          <div className="flex flex-col gap-5 lg:gap-[22px] lg:pr-6">
            <Link href="/" aria-label="Payva home" className="w-fit">
              <Image
                src="/logo.svg"
                alt="Payva"
                width={135}
                height={40}
                className="h-auto w-[117px] lg:w-[135px]"
              />
            </Link>
            <p className="m-0 max-w-[300px] text-[15px] lg:text-base leading-relaxed text-[#C7D5DE]">
              Send money between Canada, the UK and Nigeria — fast, secure and
              fully regulated.
            </p>
            <div className="flex gap-2.5 lg:mt-1">
              {socials.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-11 place-items-center rounded-full border border-white/[0.18] text-white transition-colors hover:bg-white/10"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <Divider className="my-8 lg:hidden" />

          {/* Two columns on phones; on large screens each nav is its own column */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:contents">
            {quickLinks.map((section) => (
              <nav
                key={section.title}
                aria-label={section.title}
                className="flex flex-col gap-3 lg:gap-3.5"
              >
                <h2 className="m-0 mb-1 lg:mb-1.5 text-xs lg:text-[13px] font-semibold uppercase tracking-[0.12em] text-[#6FD0C3]">
                  {section.title}
                </h2>
                {section.links.map((link) => (
                  <Link
                    key={link.title}
                    href={link.route}
                    className="text-[15px] text-[#C7D5DE] transition-colors hover:text-white"
                  >
                    {link.title}
                  </Link>
                ))}
              </nav>
            ))}
          </div>
        </div>

        <Divider className="mt-8 mb-6 lg:mt-12 lg:mb-8" />

        {/* Regulatory badges + statement */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-12">
          <div className="flex flex-col items-start gap-2 lg:gap-2.5 lg:flex-none">
            {registrations.map(({ label, icon }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-full border border-[#6FD0C3]/35 bg-[#6FD0C3]/12 px-3.5 py-2 text-[13px] font-medium text-[#E6F4F1]"
              >
                {icon}
                {label}
              </div>
            ))}
          </div>
          <p className="m-0 mt-4 lg:mt-0 max-w-[820px] text-[13px] lg:text-sm leading-relaxed lg:leading-[1.65] text-[#AFC2CE]">
            Payva Payment Limited is registered with the Financial Transactions
            and Reports Analysis Centre of Canada (FINTRAC) as a Money Services
            Business (MSB), registration number C100000757, to provide foreign
            exchange and money transfer services, and is registered with the
            Bank of Canada as a Payment Service Provider (PSP).
          </p>
        </div>

        <Divider className="mt-6 mb-5 lg:mt-8 lg:mb-6" />

        {/* Copyright + address */}
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between lg:gap-6 text-[13px] lg:text-sm leading-normal text-[#AFC2CE]">
          <span>
            © {new Date().getFullYear()} Payva Payment Limited. All rights
            reserved.
          </span>
          <span className="flex items-start lg:items-center gap-2">
            <svg
              width="16"
              height="16"
              {...badgeIconProps}
              className="mt-0.5 lg:mt-0 shrink-0"
            >
              <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            Suite 900, 903 8 Avenue SW, Calgary, Alberta T2P 0P7, Canada
          </span>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
