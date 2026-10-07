import { ImageResponse } from "next/og";
import { LEAF_PATH, MARK_ROWS } from "@/components/brand/Logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Full-bleed square: iOS applies its own rounded mask.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#063b2d",
        }}
      >
        <svg width="132" height="132" viewBox="0 0 100 100">
          {MARK_ROWS.flatMap(([cy, xs, opacity]) =>
            xs.map((cx) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7.2" fill="#34c98a" opacity={opacity} />
            ))
          )}
          <path d={LEAF_PATH} fill="#c8f25a" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
