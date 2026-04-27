"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const products = [
  {
    img: "https://www.oliveapp.com/_next/image?url=%2Fassets%2Fimages%2Fhow-to%2Fslider%2Fproduct-6.png&w=256&q=75",
    name: "Larabar Chocolate Chip Cookie Dough Fruit & Nut Bar",
    brand: "Larabar",
    score: "92/100",
    label: "Excellent",
    color: "#22a05a",
    bgColor: "#f0f7f0",
    oliver:
      '"This product scored well because it doesn\'t contain processed sugars, harmful additives, or seed oils. The slight deduction for processing indicates it\'s not entirely raw, but it\'s a good option aligned with your goals."',
  },
  {
    img: "https://www.oliveapp.com/_next/image?url=%2Fassets%2Fimages%2Fhow-to%2Fslider%2Fproduct-10.png&w=256&q=75",
    name: "Fig and Olive Crackers, Fig and Olive",
    brand: "Lesley Stowe",
    score: "46/100",
    label: "Avoid",
    color: "#e24b4a",
    bgColor: "#f5ede0",
    oliver:
      '"This product\'s low score comes from processed sugars like honey and brown sugar, which can impact your family\'s health. There are several additives that aren\'t ideal for your goal of avoiding processed foods."',
  },
  {
    img: "https://www.oliveapp.com/_next/image?url=%2Fassets%2Fimages%2Fhow-to%2Fslider%2Fproduct-4.png&w=256&q=75",
    name: "KIND Dark Chocolate Nuts & Sea Salt Bar",
    brand: "KIND",
    score: "74/100",
    label: "Good",
    color: "#d4870a",
    bgColor: "#fef3e2",
    oliver:
      '"This bar has a decent score thanks to whole food ingredients like almonds and dark chocolate. However, it contains moderate sugar. A better choice than most snack bars, but consume in moderation."',
  },
  {
    img: "https://www.oliveapp.com/_next/image?url=%2Fassets%2Fimages%2Fhow-to%2Fslider%2Fproduct-5.png&w=256&q=75",
    name: "San Pellegrino Sparkling Natural Mineral Water",
    brand: "San Pellegrino",
    score: "91/100",
    label: "Excellent",
    color: "#22a05a",
    bgColor: "#e8f4fd",
    oliver:
      '"This product scores well because it\'s naturally sourced mineral water with no additives, artificial flavors, or harmful ingredients. An excellent hydration choice for your entire family."',
  },
  {
    img: "https://www.oliveapp.com/_next/image?url=%2Fassets%2Fimages%2Fhow-to%2Fslider%2Fproduct-6.png&w=256&q=75",
    name: "Sea Salt & Vinegar Potato Crisps",
    brand: "Popchips",
    score: "58/100",
    label: "Caution",
    color: "#d4870a",
    bgColor: "#fef6e4",
    oliver:
      '"This product has moderate sodium and some artificial flavoring agents. While it\'s a lighter snack option, the high sodium content may not be ideal for daily consumption by your family."',
  },
];

const ITEM_WIDTH = 100;
const GAP = 10;

export default function PhoneMockup() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [cardFading, setCardFading] = useState(false);
  const [displayedProduct, setDisplayedProduct] = useState(products[0]);
  const autoTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((idx: number) => {
    if (idx < 0 || idx >= products.length) return;
    setActiveIdx(idx);
    setCardFading(true);
    setTimeout(() => {
      setDisplayedProduct(products[idx]);
      setCardFading(false);
    }, 180);
  }, []);

  const restartAuto = useCallback(() => {
    if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    autoTimerRef.current = setInterval(() => {
      setActiveIdx((prev) => {
        const next = (prev + 1) % products.length;
        goTo(next);
        return next;
      });
    }, 2800);
  }, [goTo]);

  useEffect(() => {
    restartAuto();
    return () => {
      if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    };
  }, [restartAuto]);

  // Center the active item in the strip
  // Strip container width = 288px (phone inner width), center = 144px
  // Each item = ITEM_WIDTH + GAP = 110px
  const STRIP_CENTER = 144;
  const stripOffset = STRIP_CENTER - (activeIdx * (ITEM_WIDTH + GAP) + ITEM_WIDTH / 2);

  return (
    <div className="relative flex justify-center items-center min-h-[700px] bg-[#F5FAF6]">
      {/* Phone shell */}
      <div
        style={{
          position: "relative",
          width: 300,
          height: 630,
          flexShrink: 0,
        }}
      >
        {/* White phone body */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "white",
            borderRadius: 42,
            border: "6px solid rgba(200,195,185,0.6)",
            boxShadow: "0 24px 64px rgba(0,0,0,0.18), 0 4px 16px rgba(0,0,0,0.10)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Dynamic Island */}
          <div
            style={{
              width: 100,
              height: 28,
              background: "#000",
              borderRadius: 20,
              margin: "14px auto 0",
              flexShrink: 0,
            }}
          />

          {/* === IMAGE STRIP === */}
          <div
            style={{
              position: "relative",
              height: 160,
              flexShrink: 0,
              overflow: "hidden",
            }}
          >
            {/* Left fade */}
            <div
              style={{
                position: "absolute",
                top: 0, left: 0, bottom: 0,
                width: 100,
                background: "linear-gradient(to right, white 40%, transparent 100%)",
                zIndex: 2,
                pointerEvents: "none",
              }}
            />
            {/* Right fade */}
            <div
              style={{
                position: "absolute",
                top: 0, right: 0, bottom: 0,
                width: 100,
                background: "linear-gradient(to left, white 40%, transparent 100%)",
                zIndex: 2,
                pointerEvents: "none",
              }}
            />

            {/* Strip track */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: GAP,
                position: "absolute",
                top: "50%",
                left: 0,
                transform: `translateY(-50%) translateX(${stripOffset}px)`,
                transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
                willChange: "transform",
              }}
            >
              {products.map((product, i) => {
                const isActive = i === activeIdx;
                return (
                  <button
                    key={i}
                    onClick={() => { goTo(i); restartAuto(); }}
                    style={{
                      width: ITEM_WIDTH,
                      height: ITEM_WIDTH,
                      borderRadius: 18,
                      overflow: "hidden",
                      flexShrink: 0,
                      background: product.bgColor,
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                      transform: isActive ? "scale(1.22)" : "scale(0.78)",
                      opacity: isActive ? 1 : 0.32,
                      transition: "opacity 0.45s ease, transform 0.45s ease",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.img}
                      alt={product.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* === CARD AREA === */}
          <div
            style={{
              flex: 1,
              borderTop: "1px solid #f0ede8",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                opacity: cardFading ? 0 : 1,
                transform: cardFading ? "translateY(5px)" : "translateY(0)",
                transition: "opacity 0.18s ease, transform 0.18s ease",
              }}
            >
              {/* Product row */}
              <div style={{ display: "flex", gap: 10, padding: "14px 14px 10px", alignItems: "flex-start" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={displayedProduct.img}
                  alt={displayedProduct.name}
                  style={{
                    width: 70,
                    height: 70,
                    borderRadius: 14,
                    objectFit: "contain",
                    background: displayedProduct.bgColor,
                    padding: 5,
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#1a1a1a",
                      lineHeight: 1.3,
                      marginBottom: 2,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {displayedProduct.name}
                  </p>
                  <p style={{ fontSize: 10, color: "#999", marginBottom: 6 }}>
                    {displayedProduct.brand}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <div
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          background: displayedProduct.color,
                          transition: "background 0.3s",
                        }}
                      />
                      <span style={{ fontSize: 12, fontWeight: 700, color: "#1a1a1a" }}>
                        {displayedProduct.score}
                      </span>
                      <span style={{ fontSize: 10, fontWeight: 600, color: displayedProduct.color, transition: "color 0.3s" }}>
                        {displayedProduct.label}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: 5 }}>
                      <ActionBtn><HeartIcon /></ActionBtn>
                      <ActionBtn><ShareIcon /></ActionBtn>
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div style={{ height: 1, background: "#f0ede8", margin: "0 14px 8px" }} />

              {/* Oliver Says */}
              <div style={{ padding: "0 14px 10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      background: "#f5f2e8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 13,
                      flexShrink: 0,
                    }}
                  >
                    🫒
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#1a1a1a" }}>Oliver Says:</span>
                </div>
                <p
                  style={{
                    fontSize: 10,
                    color: "#666",
                    lineHeight: 1.55,
                    display: "-webkit-box",
                    WebkitLineClamp: 4,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {displayedProduct.oliver}
                </p>
              </div>

              {/* Breakdown */}
              <div
                style={{
                  marginTop: "auto",
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#1a1a1a",
                  padding: "8px 14px 10px",
                  borderTop: "1px solid #f0ede8",
                }}
              >
                Breakdown
              </div>
            </div>

            {/* Dots indicator */}
            <div style={{ display: "flex", justifyContent: "center", gap: 6, padding: "6px 0" }}>
              {products.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { goTo(i); restartAuto(); }}
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    background: i === activeIdx ? "#22a05a" : "#ddd",
                    transform: i === activeIdx ? "scale(1.3)" : "scale(1)",
                    transition: "background 0.3s, transform 0.3s",
                  }}
                />
              ))}
            </div>

            {/* Home bar */}
            <div
              style={{
                width: 90,
                height: 4,
                borderRadius: 4,
                background: "#e0ddd8",
                margin: "4px auto 10px",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionBtn({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: 26,
        height: 26,
        borderRadius: "50%",
        border: "1.5px solid #e8e4de",
        background: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {children}
    </div>
  );
}

function HeartIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}