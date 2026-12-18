"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExpandIcon,
} from "@/components/common/PremiumIcons";
import { galleryHighlights } from "@/data/gallery";
import { SectionHeader } from "@/components/common/SectionHeader";
import { AccentBadge } from "@/components/common/Badge";
import { Reveal } from "@/components/common/MotionPrimitives";

export function CommunityHighlightsSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [displayIndex, setDisplayIndex] = useState<number>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const openLightbox = (index: number) => {
    setDirection(1);
    setDisplayIndex(index);
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      setSelectedIndex(null);
    }
  };

  const goNext = useCallback(() => {
    setDirection(1);
    setSelectedIndex((prev) => {
      const next = prev === null ? 0 : (prev + 1) % galleryHighlights.length;
      setDisplayIndex(next);
      return next;
    });
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setSelectedIndex((prev) => {
      const next =
        prev === null
          ? 0
          : (prev - 1 + galleryHighlights.length) % galleryHighlights.length;
      setDisplayIndex(next);
      return next;
    });
  }, []);

  // Sync React selection with native top-layer <dialog>.showModal()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (selectedIndex === null && dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  // Native close event & progressive-enhancement light-dismiss fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setSelectedIndex(null);
    };
    dialog.addEventListener("close", handleClose);

    // Fallback for browsers without native `closedby="any"` support (e.g. Safari)
    let cleanupFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupFallback?.();
    };
  }, []);

  // Arrow key navigation while dialog is open
  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        goNext();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, goNext, goPrev]);

  const activeItem = galleryHighlights[displayIndex];

  return (
    <section className="py-16 sm:py-24">
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Community Highlights"
          accent="yellow"
          title="Snapshots of learning, pairing, and shipping together."
          description="Workshops, hackathons, technical sessions, and campus meetups across Amity University Patna."
        />

        {/* Editorial Asymmetric Gallery */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {galleryHighlights.map((item, idx) => {
            const spanClasses =
              idx === 0 || idx === 3 ? "md:col-span-7" : "md:col-span-5";
            return (
              <Reveal key={item.id} delay={idx * 0.06} className={spanClasses}>
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  className="press-feedback group relative block w-full overflow-hidden rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] text-left transition-[border-color,box-shadow] duration-200 hover:border-[#202124]/30 hover:shadow-md"
                  aria-label={`View larger photo: ${item.title}`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 55vw"
                      className="card-hover-media object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#202124]/75 via-[#202124]/10 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#202124] opacity-90 shadow-xs">
                      <ExpandIcon className="h-4 w-4" />
                    </div>
                    <div className="absolute right-0 bottom-0 left-0 p-5 sm:p-6">
                      <AccentBadge accent={item.accentColor}>{item.category}</AccentBadge>
                      <h3 className="mt-2.5 font-display text-lg font-bold text-white sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-white/85 sm:text-sm">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Native Top-Layer Modal Lightbox (keeps last active item mounted for smooth exit) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="gallery-lightbox-title"
        {...({ closedby: "any" } as Record<string, string>)}
        className="lightbox-dialog m-auto w-[min(calc(100vw-2rem),56rem)] overflow-hidden rounded-3xl border border-[#DADCE0] bg-white p-0 shadow-2xl"
      >
        <div>
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8F9FA]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeItem.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * 12 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -12 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.14, ease: "easeOut" }
                    : { duration: 0.22, ease: [0.23, 1, 0.32, 1] }
                }
                className="relative h-full w-full"
              >
                <Image
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              autoFocus
              onClick={closeLightbox}
              aria-label="Close photo preview"
              className="press-feedback absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#202124] shadow-md transition-colors hover:bg-[#F1F3F4]"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeItem.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * 8 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -8 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.14, ease: "easeOut" }
                    : { duration: 0.2, ease: [0.23, 1, 0.32, 1] }
                }
              >
                <AccentBadge accent={activeItem.accentColor}>
                  {activeItem.category}
                </AccentBadge>
                <h1
                  id="gallery-lightbox-title"
                  className="mt-2 font-display text-xl font-bold text-[#202124]"
                >
                  {activeItem.title}
                </h1>
                <p className="mt-1 text-sm text-[#5F6368]">{activeItem.caption}</p>
              </motion.div>
            </AnimatePresence>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="press-feedback inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DADCE0] bg-white text-[#202124] transition-colors hover:bg-[#F8F9FA]"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="press-feedback inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DADCE0] bg-white text-[#202124] transition-colors hover:bg-[#F8F9FA]"
              >
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}
