"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  collectionName: string;
  imageSrc: string;
}

const PLACEHOLDER_COLORS = [
  "#FFFFFF",
  "#F5F0E8",
  "#C8C4BF",
  "#8B7E6A",
  "#4A4A4A",
  "#2C2C2C",
  "#1A1A1A",
];

function ShapePlaceholder({ shape }: { shape: "circle" | "oval" | "square" | "rectangle" }) {
  const baseClass = "w-[115px] h-[114px] border border-charcoal/10 flex items-center justify-center";
  switch (shape) {
    case "circle":
      return (
        <div className={baseClass}>
          <div className="w-12 h-12 rounded-full border border-charcoal/30" />
        </div>
      );
    case "oval":
      return (
        <div className={baseClass}>
          <div className="w-14 h-10 rounded-full border border-charcoal/30" />
        </div>
      );
    case "square":
      return (
        <div className={baseClass}>
          <div className="w-10 h-10 border border-charcoal/30" />
        </div>
      );
    case "rectangle":
      return (
        <div className={baseClass}>
          <div className="w-14 h-8 border border-charcoal/30" />
        </div>
      );
    default:
      return <div className={baseClass} />;
  }
}

export default function ProductModal({
  isOpen,
  onClose,
  productName,
  collectionName,
  imageSrc,
}: ProductModalProps) {
  const [visible, setVisible] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [selectedThumb, setSelectedThumb] = useState(0);

  const handleClose = useCallback(() => {
    setAnimate(false);
    setTimeout(() => {
      setVisible(false);
      onClose();
    }, 300);
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      setVisible(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimate(true));
      });
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    if (visible) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [visible, handleClose]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 ${
        animate ? "bg-black/50" : "bg-black/0"
      }`}
      onClick={handleClose}
    >
      <div
        className={`relative flex h-[70vh] w-[1219px] overflow-hidden bg-porcelain transition-all duration-300 ${
          animate ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute right-[22px] top-[20px] z-10 flex size-[39px] items-center justify-center transition-opacity hover:opacity-60 cursor-pointer"
          aria-label="Close modal"
        >
          <svg width="39" height="39" viewBox="0 0 39 39" fill="none">
            <line x1="4" y1="4" x2="35" y2="35" stroke="#1a1a1a" strokeWidth="1" />
            <line x1="35" y1="4" x2="4" y2="35" stroke="#1a1a1a" strokeWidth="1" />
          </svg>
        </button>

        <div className="flex w-full pt-[98px] pl-[61px] pr-[61px]">
          {/* Left Column */}
          <div className="shrink-0">
            <div className="relative h-[495px] w-[497px] overflow-hidden">
              <Image
                src={imageSrc}
                alt={productName}
                fill
                className="object-cover"
              />
            </div>
            <div className="mt-[10px] flex gap-[12px]">
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedThumb(i)}
                  className={`relative h-[115px] w-[115px] shrink-0 overflow-hidden cursor-pointer ${
                    selectedThumb === i ? "ring-2 ring-charcoal" : ""
                  }`}
                >
                  <Image
                    src={imageSrc}
                    alt=""
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
            <div className="mt-4 flex justify-center">
              <button type="button" aria-label="Navigate images" className="text-charcoal/70 hover:text-charcoal transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="ml-[69px] flex flex-1 flex-col overflow-y-auto pb-8">
            <span className="inline-flex w-fit border border-charcoal/30 rounded-[5px] px-[24px] py-[6px] text-[14px] font-light text-charcoal">
              {collectionName}
            </span>
            <h1 className="mt-[12px] text-[40px] font-extralight leading-[46px] text-charcoal">
              {productName} Collection
            </h1>

            {/* Color section */}
            <div className="mt-[30px]">
              <h3 className="text-[22px] font-extralight leading-[38px] text-charcoal">
                Color
              </h3>
              <div className="mt-[15px] h-px w-full bg-charcoal/20" />
              <div className="mt-[30px] flex gap-[25px]">
                {PLACEHOLDER_COLORS.map((hex, i) => (
                  <button
                    key={i}
                    type="button"
                    className="h-[50px] w-[50px] shrink-0 rounded-full border border-charcoal/20 cursor-pointer transition-all hover:border-charcoal/50"
                    style={{ backgroundColor: hex }}
                    aria-label={`Color ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Shape Overview section */}
            <div className="mt-[40px]">
              <h3 className="text-[22px] font-extralight leading-[38px] text-charcoal">
                Shape Overview
              </h3>
              <div className="mt-[15px] h-px w-full bg-charcoal/20" />
              <div className="mt-[30px] flex gap-[13px]">
                <ShapePlaceholder shape="circle" />
                <ShapePlaceholder shape="oval" />
                <ShapePlaceholder shape="square" />
                <ShapePlaceholder shape="rectangle" />
              </div>
            </div>

            {/* Backstamps section */}
            <div className="mt-[40px]">
              <h3 className="text-[22px] font-extralight leading-[38px] text-charcoal">
                Backstamps
              </h3>
              <div className="mt-[15px] h-px w-full bg-charcoal/20" />
              <div className="mt-[30px] flex gap-[13px]">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-[114px] w-[115px] shrink-0 border border-charcoal/10 bg-beige"
                  />
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-[40px] flex gap-[9px]">
              <button
                type="button"
                className="btn-outline-dark flex h-[63px] w-[289px] shrink-0 items-center justify-center gap-2 !p-0"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <path d="M22 6l-10 7L2 6" />
                </svg>
                Inquire About Product
              </button>
              <button
                type="button"
                className="btn-outline-dark flex h-[63px] w-[231px] shrink-0 items-center justify-center gap-2 !p-0"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                Add to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
