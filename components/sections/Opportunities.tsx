"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  FileDown,
  Globe2,
  Handshake,
  MessageSquare,
} from "lucide-react";
import Availability from "@/components/ui/Availability";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { linkTarget } from "@/lib/utils";

const opportunities = [
  { icon: Briefcase, label: "Full-time positions" },
  { icon: Building2, label: "On-site and hybrid roles in Pakistan" },
  { icon: Globe2, label: "International remote opportunities" },
  { icon: Handshake, label: "Freelance and contract projects" },
];

/**
 * Closing call to action. Two equal paths: the CV for recruiters and hiring
 * managers, a project conversation for founders, businesses and agencies.
 */
export default function Opportunities() {
  return (
    <section className="section-pad">
      <div className="container-max">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-line bg-paper-alt px-6 py-12 sm:px-10 md:py-16 lg:px-14">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
            />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
              <div>
                <Availability />
                <h2 className="mt-6 text-balance text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
                  Let&apos;s Build Something Meaningful
                </h2>
                <p className="mt-4 max-w-xl text-pretty leading-relaxed text-ink-muted">
                  I&apos;m open to software engineering opportunities where I can contribute my
                  full-stack development experience, solve technical challenges, and build
                  scalable digital products.
                </p>

                {/* Full-width and stacked on phones, side by side from sm */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a href={site.resume} download={site.resumeFileName} className="btn btn-primary">
                    <FileDown className="h-4 w-4" /> Download CV
                  </a>
                  <a
                    href={site.projectHref}
                    {...linkTarget(site.projectHref)}
                    className="btn btn-secondary"
                  >
                    <MessageSquare className="h-4 w-4 text-ink-muted" /> Discuss a Project
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                  <a
                    href={site.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-accent group"
                  >
                    View CV in browser
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                  </a>
                  <Link href="/projects" className="link-accent group">
                    View projects
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              <div>
                <p className="label mb-4">Open to</p>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {opportunities.map((o) => (
                    <li
                      key={o.label}
                      className="flex items-center gap-3.5 rounded-xl border border-line bg-paper p-3.5 shadow-card"
                    >
                      <span className="icon-tile h-9 w-9">
                        <o.icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-medium text-ink">{o.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
