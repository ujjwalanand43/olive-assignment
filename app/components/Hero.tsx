import Link from "next/link";

const avatars = [
  "https://i.pravatar.cc/40?img=1",
  "https://i.pravatar.cc/40?img=2",
  "https://i.pravatar.cc/40?img=3",
  "https://i.pravatar.cc/40?img=4",
];

export default function Hero() {
  return (
    <section
      className="w-full flex flex-col items-center text-center px-6 pt-16 pb-24"
      style={{ background: "#f5faf6" }}
    >
      {/* ── Avatar + Trust Badge ── */}
      <div className="flex items-center gap-3 mb-10">
        {/* Stacked Avatars */}
        <div className="flex items-center">
          {avatars.map((src, i) => (
            <img
              key={i}
              src={src}
              alt="User avatar"
              width={36}
              height={36}
              loading="lazy"
              className="rounded-full border-2 border-white object-cover"
              style={{
                marginLeft: i === 0 ? 0 : "-10px",
                width: "36px",
                border: "2px solid #f5faf6",
                height: "36px",
              }}
            />
          ))}
          {/* +5k badge */}
          <div
            className="flex items-center justify-center rounded-full border-2 border-white
                       text-xs font-semibold"
            style={{
              width: "36px",
              height: "36px",
              marginLeft: "-10px",
              background: "var(--color-surface-2)",
              color: "var(--color-text-muted)",
              border: "2px solid #f5faf6",
              fontSize: "10px",
            }}
          >
            5k+
          </div>
        </div>

        {/* Trust Text */}
        <p
          className="font-medium"
          style={{ color: "var(--color-text-muted)", fontSize: "0.75rem" }}
        >
          Trusted by thousands of healthy families
        </p>
      </div>

      {/* ── Main Heading ── */}
      <h1
        className=" leading-tight mb-6"
        style={{
    fontSize: "clamp(4rem, 5vw + 1rem, 5rem)",
          color: "var(--color-primary)",
          maxWidth: "780px",
          fontWeight: 600,
          lineHeight: "1.1",
          letterSpacing: "-0.02em",
        }}
      >
        The Safest Way to
        <br />
        Shop for Groceries
      </h1>

      {/* ── Subtitle ── */}
      <p
        className="mb-10 leading-relaxed"
        style={{
          fontSize: "1rem", 
          color: "var(--color-text-muted)",
          maxWidth: "480px",
          textAlign: "center",
        }}
      >
        Use the Olive Food Scanner App to Instantly Eliminate Harmful
        Ingredients from Your Family&apos;s Diet and Get Expert-Backed Food
        Insights
      </p>

      {/* ── CTA Button ── */}
      <Link
        href="#download"
        className="flex items-center gap-2.5 px-5 py-3 rounded-full
                   text-sm  transition-all
                   hover:opacity-90 active:scale-95"
        style={{
          background: "var(--color-primary)",
          color: "#ffffff",
          boxShadow: "var(--shadow-md)",
        }}
      >
        {/* Apple Icon */}
        <AppleIcon />
        Download for iOS
      </Link>
    </section>
  );
}

function AppleIcon() {
  return (
    <svg
      width="16"
      height="18"
      viewBox="0 0 814 1000"
      fill="white"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5
               0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9
               -42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5
               c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4
               C46 790.7 0 663 0 541.8c0-207.5 135.4-317.3 269-317.3
               70.6 0 129.5 46.4 173.4 46.4 42.7 0 109.2-49.8 188.2-49.8
               24.3 0 108.2 2.6 168.6 71.8zm-174.5-92.6c31.1-36.9 53.1-88.1
               53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1
               75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1
               3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"
      />
    </svg>
  );
}
