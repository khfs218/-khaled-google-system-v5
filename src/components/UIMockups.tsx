import React from "react";
import { THEME } from "../theme";
import { KhaledTechLogo } from "./BrandLogos";
import { LTRToken } from "./CinemaLayers";

export const DirectionalText: React.FC<{
  dir: "rtl" | "ltr";
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ dir, style, children }) => (
  <div
    dir={dir}
    style={{
      direction: dir,
      unicodeBidi: "embed",
      textAlign: dir === "rtl" ? "right" : "left",
      fontFamily: dir === "rtl" ? THEME.fonts.arabic : THEME.fonts.display,
      ...style,
    }}
  >
    {children}
  </div>
);

/* 1. SPOTIFY MOCKUP */
export const SpotifyMockup: React.FC<{
  dir: "rtl" | "ltr";
  brandName: string;
  accentColor: string;
  headline: string;
  headlineOpacity: number;
  coverBlurPx: number;
  lowerTracksBlurPx: number;
  track1Visible: boolean;
  track1Spring: number;
  track1Content: React.ReactNode;
  track2Visible: boolean;
  track2Spring: number;
  track2Content: React.ReactNode;
}> = ({
  dir,
  brandName,
  accentColor,
  headline,
  headlineOpacity,
  coverBlurPx,
  lowerTracksBlurPx,
  track1Visible,
  track1Spring,
  track1Content,
  track2Visible,
  track2Spring,
  track2Content,
}) => (
  <div
    style={{
      width: 840,
      padding: "56px 46px",
      borderRadius: 36,
      background: "linear-gradient(180deg, #1D3527 0%, #121212 38%)",
      boxShadow: "0 45px 120px rgba(0,0,0,0.85)",
      border: "1px solid rgba(255,255,255,0.08)",
    }}
  >
    {/* Header */}
    <div style={{ display: "flex", alignItems: "flex-end", gap: 40, marginBottom: 56 }}>
      <div
        style={{
          width: 280,
          height: 280,
          borderRadius: 16,
          background: "#FFFFFF",
          boxShadow: "0 20px 55px rgba(0,0,0,0.65)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          filter: coverBlurPx > 0.1 ? `blur(${coverBlurPx.toFixed(2)}px)` : undefined,
          flexShrink: 0,
        }}
      >
        <KhaledTechLogo size={88} />
        <div
          style={{
            fontFamily: THEME.fonts.display,
            fontWeight: 700,
            fontSize: 28,
            color: "#090B0E",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {brandName}
        </div>
      </div>

      <div style={{ flex: 1 }}>
        <div
          style={{
            fontFamily: THEME.fonts.mono,
            fontSize: 20,
            letterSpacing: "0.16em",
            color: THEME.colors.spotifyGreen,
            marginBottom: 10,
          }}
        >
          ALBUM • 2026
        </div>
        <DirectionalText
          dir={dir}
          style={{
            fontSize: 122,
            fontWeight: 700,
            lineHeight: 1.0,
            color: "#FFFFFF",
            opacity: headlineOpacity,
            textShadow: "0 0 42px rgba(29,185,84,0.35)",
          }}
        >
          {headline}
        </DirectionalText>
        <div
          style={{
            marginTop: 18,
            fontFamily: THEME.fonts.display,
            fontSize: 24,
            color: "#B3B3B3",
          }}
        >
          {brandName} • 2026 • 5 tracks, 00:45
        </div>
      </div>
    </div>

    {/* Play bar */}
    <div style={{ display: "flex", alignItems: "center", gap: 26, marginBottom: 36 }}>
      <div
        style={{
          width: 78,
          height: 78,
          borderRadius: "50%",
          background: THEME.colors.spotifyGreen,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 10px 30px rgba(29,185,84,0.45)",
        }}
      >
        <svg width={32} height={32} viewBox="0 0 24 24" fill="#000">
          <polygon points="6,4 20,12 6,20" />
        </svg>
      </div>
      <div style={{ fontFamily: THEME.fonts.mono, fontSize: 22, color: "#B3B3B3" }}>
        ZERO-BUDGET PRODUCTION PLAYLIST
      </div>
    </div>

    {/* Tracks */}
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
          padding: "22px 26px",
          borderRadius: 16,
          background: track1Visible ? "rgba(29,185,84,0.12)" : "rgba(255,255,255,0.03)",
          border: track1Visible
            ? "1px solid rgba(29,185,84,0.45)"
            : "1px solid transparent",
          minHeight: 96,
        }}
      >
        <span
          style={{
            fontFamily: THEME.fonts.mono,
            fontSize: 28,
            color: THEME.colors.spotifyGreen,
            fontWeight: 700,
            width: 44,
          }}
        >
          1
        </span>
        <div
          style={{
            flex: 1,
            opacity: track1Visible ? track1Spring : 0,
            transform: `translateY(${(1 - track1Spring) * 20}px)`,
          }}
        >
          <DirectionalText dir={dir} style={{ fontSize: 38, fontWeight: 700, color: "#FFFFFF" }}>
            {track1Content}
          </DirectionalText>
          <div
            style={{
              fontFamily: THEME.fonts.display,
              fontSize: 22,
              color: "#A3A3A3",
              marginTop: 4,
              textAlign: dir === "rtl" ? "right" : "left",
            }}
          >
            {brandName}
          </div>
        </div>
        <span style={{ fontFamily: THEME.fonts.mono, fontSize: 22, color: "#A3A3A3", flexShrink: 0 }}>
          0:03
        </span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
          padding: "22px 26px",
          borderRadius: 16,
          background: track2Visible ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.02)",
          minHeight: 96,
        }}
      >
        <span
          style={{
            fontFamily: THEME.fonts.mono,
            fontSize: 28,
            color: "#FFFFFF",
            fontWeight: 700,
            width: 44,
          }}
        >
          2
        </span>
        <div
          style={{
            flex: 1,
            opacity: track2Visible ? track2Spring : 0,
            transform: `translateY(${(1 - track2Spring) * 22}px)`,
          }}
        >
          <DirectionalText dir={dir} style={{ fontSize: 38, fontWeight: 700, color: accentColor }}>
            {track2Content}
          </DirectionalText>
          <div
            style={{
              fontFamily: THEME.fonts.display,
              fontSize: 22,
              color: "#A3A3A3",
              marginTop: 4,
              textAlign: dir === "rtl" ? "right" : "left",
            }}
          >
            Google • Gemini • AI Studio • Antigravity
          </div>
        </div>
        <span style={{ fontFamily: THEME.fonts.mono, fontSize: 22, color: "#A3A3A3" }}>
          0:45
        </span>
      </div>

      {[
        { n: 3, title: "Cloud Render 60fps", sub: "GitHub Actions • Zero PC" },
        { n: 4, title: "Studio Audio -14 LUFS", sub: "Google AI Studio" },
        { n: 5, title: "No Subscriptions Needed", sub: `${brandName} System` },
      ].map((t) => (
        <div
          key={t.n}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 26px",
            opacity: 0.52,
            filter:
              lowerTracksBlurPx > 0.1
                ? `blur(${lowerTracksBlurPx.toFixed(2)}px)`
                : undefined,
          }}
        >
          <span style={{ fontFamily: THEME.fonts.mono, fontSize: 24, color: "#888", width: 44 }}>
            {t.n}
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: THEME.fonts.display, fontSize: 28, color: "#D4D4D4", fontWeight: 600 }}>
              {t.title}
            </div>
            <div style={{ fontFamily: THEME.fonts.display, fontSize: 20, color: "#737373" }}>
              {t.sub}
            </div>
          </div>
          <span style={{ fontFamily: THEME.fonts.mono, fontSize: 20, color: "#737373" }}>
            2:14
          </span>
        </div>
      ))}
    </div>
  </div>
);

/* 2. INSTAGRAM MOCKUP */
export const InstagramMockup: React.FC<{
  dir: "rtl" | "ltr";
  handle: string;
  domain: string;
  accentColor: string;
  mediaBlurPx: number;
  line1Text: string;
  showCursorOnLine1: boolean;
  showLine2: boolean;
  line2Text: string;
  commentsLabel: string;
  mediaSlot: React.ReactNode;
}> = ({
  dir,
  handle,
  domain,
  accentColor,
  mediaBlurPx,
  line1Text,
  showCursorOnLine1,
  showLine2,
  line2Text,
  commentsLabel,
  mediaSlot,
}) => (
  <div
    style={{
      width: 820,
      borderRadius: 34,
      background: "#FFFFFF",
      boxShadow: "0 30px 90px rgba(0,0,0,0.16)",
      border: "1px solid rgba(0,0,0,0.08)",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "24px 30px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <KhaledTechLogo size={56} />
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: THEME.fonts.display, fontWeight: 700, fontSize: 28, color: "#0F172A" }}>
              {handle}
            </span>
            <svg width={24} height={24} viewBox="0 0 24 24" fill="#0095F6">
              <path d="M12 2l2.4 2.4 3.4-.5.9 3.3 3.1 1.4-1.1 3.2 1.1 3.2-3.1 1.4-.9 3.3-3.4-.5L12 22l-2.4-2.4-3.4.5-.9-3.3-3.1-1.4 1.1-3.2-1.1-3.2 3.1-1.4.9-3.3 3.4.5L12 2zm-1.2 13.8l5.2-5.2-1.4-1.4-3.8 3.8-1.8-1.8-1.4 1.4 3.2 3.2z" />
            </svg>
          </div>
          <div style={{ fontFamily: THEME.fonts.display, fontSize: 20, color: "#64748B" }}>
            {domain} • Original audio
          </div>
        </div>
      </div>
      <div style={{ fontSize: 32, color: "#0F172A", fontWeight: 700 }}>•••</div>
    </div>

    <div
      style={{
        position: "relative",
        width: 820,
        height: 820,
        overflow: "hidden",
        filter: mediaBlurPx > 0.1 ? `blur(${mediaBlurPx.toFixed(2)}px)` : undefined,
      }}
    >
      {mediaSlot}
    </div>

    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "22px 32px 10px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 30, fontFamily: THEME.fonts.display, fontWeight: 700, fontSize: 25, color: "#0F172A" }}>
        <span style={{ color: "#FF2E4C" }}>♥ 3,825</span>
        <span>💬 124</span>
        <span>↻ 493</span>
      </div>
      <svg width={28} height={28} viewBox="0 0 24 24" fill="none">
        <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z" stroke="#0F172A" strokeWidth="2.2" />
      </svg>
    </div>

    <div style={{ padding: "12px 32px 36px" }}>
      <DirectionalText dir={dir} style={{ fontSize: 34, fontWeight: 700, color: "#0F172A", lineHeight: 1.5 }}>
        <LTRToken style={{ fontWeight: 700, color: "#0F172A", marginLeft: dir === "rtl" ? 10 : 0, marginRight: dir === "ltr" ? 10 : 0, fontSize: 30 }}>
          {handle}
        </LTRToken>
        <span>{line1Text}</span>
        {showCursorOnLine1 && <span style={{ color: THEME.colors.electricBlue }}>|</span>}
      </DirectionalText>

      {showLine2 && (
        <DirectionalText dir={dir} style={{ marginTop: 12, fontSize: 31, fontWeight: 700, color: THEME.colors.electricBlue, lineHeight: 1.45 }}>
          <LTRToken
            style={{
              background: "#0F172A",
              color: accentColor,
              padding: "3px 14px",
              borderRadius: 8,
              fontSize: 23,
              marginLeft: dir === "rtl" ? 12 : 0,
              marginRight: dir === "ltr" ? 12 : 0,
            }}
          >
            {domain}
          </LTRToken>
          <span>{line2Text}</span>
        </DirectionalText>
      )}

      <DirectionalText dir={dir} style={{ marginTop: 14, fontSize: 21, color: "#94A3B8" }}>
        {commentsLabel}
      </DirectionalText>
    </div>
  </div>
);

/* 3. APPLE NOTES MOCKUP */
export interface AppleNoteLineItem {
  brand: string;
  prefix: string;
  shownBody: string;
  shownEnd: string;
  isActive: boolean;
}

export const AppleNotesHeader: React.FC<{
  dir: "rtl" | "ltr";
  timeLabel: string;
  silentLabel: string;
  checkSlide: number;
}> = ({ dir, timeLabel, silentLabel, checkSlide }) => (
  <>
    {/* iOS Status Bar */}
    <div
      style={{
        position: "absolute",
        top: 54,
        left: 68,
        right: 68,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontFamily: THEME.fonts.display,
        fontWeight: 700,
        fontSize: 30,
        color: "#111827",
        zIndex: 10,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <LTRToken style={{ fontSize: 32, fontWeight: 700 }}>{timeLabel}</LTRToken>
        <span
          style={{
            background: "#F3F4F6",
            color: "#6B7280",
            borderRadius: 99,
            padding: "4px 14px",
            fontSize: 18,
            fontFamily: dir === "rtl" ? THEME.fonts.arabic : THEME.fonts.display,
          }}
        >
          {silentLabel}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span>5G</span>
        <div
          style={{
            width: 48,
            height: 24,
            borderRadius: 7,
            border: "2.5px solid #111827",
            padding: 3,
            display: "flex",
          }}
        >
          <div style={{ width: "84%", height: "100%", background: "#111827", borderRadius: 3 }} />
        </div>
      </div>
    </div>

    {/* Floating Toolbar */}
    <div
      style={{
        position: "absolute",
        top: 138,
        left: 64,
        right: 64,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 10,
      }}
    >
      <span style={{ fontFamily: THEME.fonts.display, fontSize: 30, fontWeight: 600, color: "#D99A00" }}>
        ‹ Notes
      </span>
      <div
        style={{
          width: 58,
          height: 58,
          borderRadius: "50%",
          background: "#F5B800",
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 32,
          fontWeight: 700,
          boxShadow: "0 10px 24px rgba(245,184,0,0.35)",
          transform: `translateX(${(1 - checkSlide) * 90}px)`,
          opacity: checkSlide,
        }}
      >
        ✓
      </div>
    </div>
  </>
);

export const AppleNotesBody: React.FC<{
  dir: "rtl" | "ltr";
  title: string;
  cursorVisible: boolean;
  items: AppleNoteLineItem[];
}> = ({ dir, title, cursorVisible, items }) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "0 92px",
    }}
  >
    <DirectionalText
      dir={dir}
      style={{
        fontSize: 70,
        fontWeight: 700,
        color: "#111827",
        marginBottom: 42,
        borderBottom: "2px solid #F1F5F9",
        paddingBottom: 22,
      }}
    >
      {title}
    </DirectionalText>

    <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
      {items.map((ln) => (
        <DirectionalText
          key={ln.brand}
          dir={dir}
          style={{ fontSize: 40, fontWeight: 600, color: "#1F2937", lineHeight: 1.5 }}
        >
          <LTRToken
            style={{
              color: "#D99A00",
              fontWeight: 700,
              marginLeft: dir === "rtl" ? 10 : 0,
              marginRight: dir === "ltr" ? 10 : 0,
            }}
          >
            {ln.prefix.trim()}
          </LTRToken>
          <LTRToken
            style={{
              fontWeight: 700,
              color: "#0F172A",
              background: "#FEF3C7",
              padding: "2px 12px",
              borderRadius: 10,
            }}
          >
            {ln.brand}
          </LTRToken>
          <span>{ln.shownBody}</span>
          {ln.shownEnd && (
            <LTRToken style={{ fontWeight: 700, color: "#0070F3" }}>
              {ln.shownEnd}
            </LTRToken>
          )}
          {ln.isActive && cursorVisible && (
            <span
              style={{
                display: "inline-block",
                width: 5,
                height: 44,
                background: "#F5B800",
                marginRight: dir === "rtl" ? 6 : 0,
                marginLeft: dir === "ltr" ? 6 : 0,
                verticalAlign: "middle",
                borderRadius: 3,
              }}
            />
          )}
        </DirectionalText>
      ))}
    </div>
  </div>
);

export const AppleNotesMockup: React.FC<{
  dir: "rtl" | "ltr";
  timeLabel: string;
  silentLabel: string;
  title: string;
  checkSlide: number;
  cursorVisible: boolean;
  items: AppleNoteLineItem[];
}> = ({
  dir,
  timeLabel,
  silentLabel,
  title,
  checkSlide,
  cursorVisible,
  items,
}) => (
  <div style={{ position: "relative", width: "100%", height: "100%" }}>
    <AppleNotesHeader
      dir={dir}
      timeLabel={timeLabel}
      silentLabel={silentLabel}
      checkSlide={checkSlide}
    />
    <AppleNotesBody
      dir={dir}
      title={title}
      cursorVisible={cursorVisible}
      items={items}
    />
  </div>
);

/* 4. X (TWITTER) COMPOSER MOCKUP */
export const XComposerMockup: React.FC<{
  dir: "rtl" | "ltr";
  domain: string;
  typedText: string;
  showCursor: boolean;
  mediaSlot: React.ReactNode;
}> = ({ dir, domain, typedText, showCursor, mediaSlot }) => (
  <div
    style={{
      width: 840,
      borderRadius: 34,
      background: "#0B0E14",
      border: "1.5px solid #242C37",
      padding: "36px 40px",
      boxShadow: "0 35px 100px rgba(0,0,0,0.9)",
    }}
  >
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
      <span style={{ fontFamily: THEME.fonts.display, fontSize: 26, color: "#71767B" }}>
        Drafts
      </span>
      <div
        style={{
          background: "#1D9BF0",
          color: "#FFFFFF",
          fontFamily: THEME.fonts.display,
          fontWeight: 700,
          fontSize: 26,
          padding: "10px 34px",
          borderRadius: 999,
        }}
      >
        Post
      </div>
    </div>

    <div
      style={{
        display: "flex",
        flexDirection: dir === "rtl" ? "row-reverse" : "row",
        gap: 20,
        marginBottom: 26,
      }}
    >
      <KhaledTechLogo size={62} />
      <div style={{ flex: 1 }}>
        <DirectionalText
          dir={dir}
          style={{ fontSize: 40, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.45, minHeight: 110 }}
        >
          {typedText}
          {showCursor && <span style={{ color: "#1D9BF0" }}>|</span>}
        </DirectionalText>
      </div>
    </div>

    <div
      style={{
        position: "relative",
        width: "100%",
        height: 640,
        borderRadius: 24,
        overflow: "hidden",
        border: "1px solid rgba(255,140,0,0.35)",
      }}
    >
      {mediaSlot}
    </div>

    <div
      style={{
        marginTop: 22,
        fontFamily: THEME.fonts.display,
        fontSize: 22,
        color: "#1D9BF0",
        fontWeight: 600,
      }}
    >
      Everyone can reply • <LTRToken>{domain}</LTRToken>
    </div>
  </div>
);
