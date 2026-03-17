"use client";

import Image from "next/image";
import { useState, useMemo, useEffect, useCallback } from "react";
import { useWishlist, type WishlistItem } from "../context/WishlistContext";

const tabs = ["All", "Hospitality collections", "Retail Collections"];

export default function WishlistPage() {
  const { items, removeItem, clearAll } = useWishlist();
  const [activeTab, setActiveTab] = useState("All");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [removeTarget, setRemoveTarget] = useState<WishlistItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeTab === "All") return items;
    if (activeTab === "Hospitality collections") {
      return items.filter((i) => i.category !== "Retail");
    }
    return items.filter((i) => i.category === "Retail");
  }, [items, activeTab]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectAll = () => {
    if (selectedIds.size === filteredItems.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredItems.map((i) => i.id)));
    }
  };

  const handleClearAll = () => {
    if (selectedIds.size > 0) {
      selectedIds.forEach((id) => removeItem(id));
      setSelectedIds(new Set());
    } else {
      clearAll();
      setSelectedIds(new Set());
    }
  };

  return (
    <>
      {/* Hero header */}
      <section className="w-full bg-beige pt-[120px] pb-[60px]">
        <div className="mx-auto max-w-[1366px] px-[74px]">
          <h1 className="text-[40px] font-extralight leading-[46px] text-charcoal">
            My Wishlist
          </h1>
          <p className="mt-[8px] text-[16px] font-light leading-[24px] text-charcoal/50">
            {items.length} item{items.length !== 1 ? "s" : ""} saved
          </p>
        </div>
      </section>

      {/* Tabs + Actions */}
      <section className="mx-auto max-w-[1366px] px-[74px] pt-[50px] pb-[60px]">
        <div className="flex items-end justify-between border-b border-charcoal/10 pb-0">
          {/* Tabs */}
          <div className="flex gap-[40px]">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-[14px] text-[16px] font-light leading-[24px] cursor-pointer transition-colors ${
                  activeTab === tab
                    ? "text-charcoal border-b-[2px] border-charcoal"
                    : "text-charcoal/40 hover:text-charcoal/70"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-[24px] pb-[14px]">
            <button
              onClick={selectAll}
              className="flex items-center gap-[8px] cursor-pointer text-[14px] font-light text-charcoal/60 hover:text-charcoal transition-colors"
            >
              <div
                className={`h-[18px] w-[18px] border border-charcoal/30 rounded-[2px] flex items-center justify-center ${
                  selectedIds.size === filteredItems.length && filteredItems.length > 0
                    ? "bg-charcoal"
                    : ""
                }`}
              >
                {selectedIds.size === filteredItems.length && filteredItems.length > 0 && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" />
                  </svg>
                )}
              </div>
              Select All
            </button>
            <button
              onClick={handleClearAll}
              className="flex items-center gap-[6px] cursor-pointer text-[14px] font-light text-charcoal/60 hover:text-charcoal transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4h12M5.5 4V2.5h5V4M6.5 7v5M9.5 7v5M3.5 4l.5 9.5h8l.5-9.5" stroke="currentColor" strokeWidth="0.8" />
              </svg>
              Clear All
            </button>
          </div>
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-[120px]">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="0.8" className="opacity-30">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <p className="mt-[20px] text-[20px] font-extralight text-charcoal/40">
              Your wishlist is empty
            </p>
            <p className="mt-[8px] text-[14px] font-light text-charcoal/30">
              Browse our collections and add items you love
            </p>
          </div>
        ) : (
          <div className="mt-[40px] grid grid-cols-4 gap-x-[17px] gap-y-[35px]">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group relative flex flex-col cursor-pointer"
                onClick={() => setRemoveTarget(item)}
              >
                {/* Select checkbox */}
                <button
                  onClick={(e) => { e.stopPropagation(); toggleSelect(item.id); }}
                  className={`absolute top-[12px] left-[12px] z-10 h-[20px] w-[20px] border rounded-[2px] flex items-center justify-center cursor-pointer transition-all ${
                    selectedIds.has(item.id)
                      ? "bg-charcoal border-charcoal"
                      : "border-charcoal/20 bg-white/80 opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {selectedIds.has(item.id) && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" />
                    </svg>
                  )}
                </button>

                {/* Wishlist heart */}
                <div className="absolute top-[12px] right-[12px] z-10">
                  <svg width="18" height="16" viewBox="0 0 15 13" fill="#1A1A1A">
                    <path
                      d="M7.5 12L1.5 6.5C0 5 0 2.5 1.5 1.5C3 0.5 5 0.5 6.5 2L7.5 3L8.5 2C10 0.5 12 0.5 13.5 1.5C15 2.5 15 5 13.5 6.5L7.5 12Z"
                      stroke="#1A1A1A"
                      strokeWidth="0.5"
                    />
                  </svg>
                </div>

                {/* Product image */}
                <div className="relative h-[307px] w-full overflow-hidden bg-beige">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain p-[20px]"
                  />
                </div>

                {/* Product info */}
                <h3 className="mt-[15px] text-[20px] font-light leading-[28px] text-charcoal">
                  {item.name}
                </h3>
                <p className="mt-[4px] text-[14px] font-light leading-[24px] text-charcoal/50">
                  {item.sku}
                </p>
                <p className="text-[14px] font-light leading-[24px] text-charcoal/50">
                  {item.dimensions}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Remove Item Popup */}
      <RemoveItemModal
        item={removeTarget}
        onConfirm={() => {
          if (removeTarget) {
            removeItem(removeTarget.id);
            setRemoveTarget(null);
          }
        }}
        onCancel={() => setRemoveTarget(null)}
      />
    </>
  );
}

function RemoveItemModal({
  item,
  onConfirm,
  onCancel,
}: {
  item: WishlistItem | null;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const [animate, setAnimate] = useState(false);

  const handleClose = useCallback(() => {
    setAnimate(false);
    setTimeout(() => {
      setVisible(false);
      onCancel();
    }, 250);
  }, [onCancel]);

  const handleConfirm = useCallback(() => {
    setAnimate(false);
    setTimeout(() => {
      setVisible(false);
      onConfirm();
    }, 250);
  }, [onConfirm]);

  useEffect(() => {
    if (item) {
      setVisible(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimate(true));
      });
    }
  }, [item]);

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

  if (!visible || !item) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-all duration-250 ${
        animate ? "bg-black/40" : "bg-black/0"
      }`}
      onClick={handleClose}
    >
      <div
        className={`relative w-[420px] bg-porcelain rounded-[2px] shadow-xl transition-all duration-250 ${
          animate ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-[16px] right-[16px] flex items-center justify-center w-[28px] h-[28px] rounded-full border border-charcoal/20 cursor-pointer transition-opacity hover:opacity-60"
          aria-label="Close"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <line x1="1" y1="1" x2="9" y2="9" stroke="#1a1a1a" strokeWidth="1" />
            <line x1="9" y1="1" x2="1" y2="9" stroke="#1a1a1a" strokeWidth="1" />
          </svg>
        </button>

        <div className="flex flex-col items-center px-[40px] pt-[40px] pb-[36px]">
          {/* Title */}
          <h2 className="text-[28px] font-extralight leading-[36px] text-charcoal">
            Remove Item?
          </h2>

          {/* Collection badge */}
          <div className="mt-[18px] inline-flex border border-charcoal/20 rounded-[2px] px-[14px] py-[4px]">
            <span className="text-[11px] font-light tracking-[0.5px] text-charcoal/70">
              {item.collection} Collection
            </span>
          </div>

          {/* Product image */}
          <div className="relative mt-[18px] h-[200px] w-[240px] overflow-hidden bg-beige">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-contain p-[16px]"
            />
          </div>

          {/* Product info */}
          <div className="mt-[14px] w-full">
            <h3 className="text-[18px] font-light leading-[26px] text-charcoal">
              {item.name}
            </h3>
            <p className="mt-[2px] text-[13px] font-light leading-[20px] text-charcoal/50">
              {item.sku}
            </p>
            <p className="text-[13px] font-light leading-[20px] text-charcoal/50">
              {item.dimensions}
            </p>
          </div>

          {/* Action buttons */}
          <div className="mt-[24px] flex w-full gap-[12px]">
            <button
              onClick={handleConfirm}
              className="flex-1 h-[48px] border border-charcoal/20 text-[14px] font-light text-charcoal cursor-pointer transition-all hover:bg-charcoal/5"
            >
              Yes, remove item
            </button>
            <button
              onClick={handleClose}
              className="flex-1 h-[48px] border border-[#8B2020]/40 text-[14px] font-light text-charcoal cursor-pointer transition-all hover:bg-[#8B2020]/5"
            >
              No, keep item
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
