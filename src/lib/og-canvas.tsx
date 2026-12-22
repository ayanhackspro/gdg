import React from "react";

export function BrandOgCanvas() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#FFFFFF",
        color: "#202124",
        padding: "64px 72px 0 72px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle Google I/O geometric accent shapes */}
      <div
        style={{
          position: "absolute",
          top: "-70px",
          right: "-60px",
          width: "300px",
          height: "300px",
          borderRadius: "9999px",
          backgroundColor: "#E8F0FE",
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "152px",
          right: "96px",
          width: "152px",
          height: "152px",
          borderRadius: "36px",
          backgroundColor: "#FEF7E0",
          border: "2px solid #FBBC04",
          transform: "rotate(12deg)",
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "148px",
          right: "184px",
          width: "44px",
          height: "44px",
          borderRadius: "9999px",
          backgroundColor: "#EA4335",
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "210px",
          right: "306px",
          width: "58px",
          height: "58px",
          borderRadius: "9999px",
          backgroundColor: "#34A853",
          opacity: 0.9,
          display: "flex",
        }}
      />

      {/* Top Brand Row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <svg
            width="64"
            height="40"
            viewBox="0 0 64 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="4"
              y="17.5"
              width="20"
              height="7"
              rx="3.5"
              transform="rotate(-35 4 17.5)"
              fill="#EA4335"
            />
            <rect
              x="8"
              y="16.5"
              width="20"
              height="7"
              rx="3.5"
              transform="rotate(35 8 16.5)"
              fill="#4285F4"
            />
            <rect
              x="40"
              y="5.5"
              width="20"
              height="7"
              rx="3.5"
              transform="rotate(35 40 5.5)"
              fill="#34A853"
            />
            <rect
              x="36"
              y="28.5"
              width="20"
              height="7"
              rx="3.5"
              transform="rotate(-35 36 28.5)"
              fill="#FBBC04"
            />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 700,
                color: "#202124",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              GDG on Campus
            </span>
            <span
              style={{
                fontSize: "19px",
                fontWeight: 500,
                color: "#5F6368",
                lineHeight: 1.25,
              }}
            >
              Amity University Patna
            </span>
          </div>
        </div>
      </div>

      {/* Center Headline */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          maxWidth: "780px",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: "88px",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.02,
            color: "#202124",
          }}
        >
          <span>Build.</span>
          <span style={{ color: "#4285F4", marginLeft: "18px" }}>Learn.</span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: "88px",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.02,
            color: "#202124",
          }}
        >
          <span>Connect.</span>
          <div
            style={{
              width: "24px",
              height: "24px",
              borderRadius: "9999px",
              backgroundColor: "#34A853",
              marginLeft: "18px",
              marginTop: "22px",
              display: "flex",
            }}
          />
        </div>
        <p
          style={{
            marginTop: "24px",
            fontSize: "28px",
            lineHeight: 1.4,
            color: "#5F6368",
            maxWidth: "700px",
          }}
        >
          Workshops, hackathons, projects, and student-led developer learning in
          Patna.
        </p>
      </div>

      {/* Bottom Meta Row + Four-Color Strip */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: "20px",
              fontWeight: 600,
              color: "#5F6368",
            }}
          >
            Student-run chapter · Patna, Bihar, India
          </span>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#F8F9FA",
              border: "1.5px solid #DADCE0",
              borderRadius: "9999px",
              padding: "10px 22px",
              fontSize: "20px",
              fontWeight: 600,
              color: "#1967D2",
            }}
          >
            gdgocaup.vercel.app
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: "1200px",
            height: "14px",
            marginLeft: "-72px",
          }}
        >
          <div style={{ flex: 1, backgroundColor: "#4285F4", display: "flex" }} />
          <div style={{ flex: 1, backgroundColor: "#EA4335", display: "flex" }} />
          <div style={{ flex: 1, backgroundColor: "#FBBC04", display: "flex" }} />
          <div style={{ flex: 1, backgroundColor: "#34A853", display: "flex" }} />
        </div>
      </div>
    </div>
  );
}
