import Link from "next/link";
import { ArrowLeftIcon, CompassIcon } from "@/components/common/PremiumIcons";
import { FourColorDots } from "@/components/common/GoogleMark";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-editorial">
        <div className="mx-auto max-w-xl rounded-[2rem] border border-[#DADCE0] bg-[#F8F9FA] p-8 text-center sm:p-12">
          <div className="flex justify-center">
            <FourColorDots />
          </div>

          <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-wider text-[#5F6368]">
            Error 404 · Page Not Found
          </p>

          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#202124] sm:text-4xl">
            Looks like this route isn&apos;t built yet.
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-[#5F6368] sm:text-base">
            The page you&apos;re looking for may have moved or doesn&apos;t exist. Head
            back home or explore upcoming community events.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#4285F4] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1967D2]"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>

            <Link
              href="/events"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-6 py-2.5 text-sm font-semibold text-[#202124] transition-colors hover:bg-[#F1F3F4]"
            >
              <CompassIcon className="h-4 w-4 text-[#34A853]" />
              <span>Explore Events</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
