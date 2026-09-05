import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0e2138",
          borderRadius: 10,
        }}
      >
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
          <path
            d="M6 11 L14 33 L22 17 L30 33 L38 11"
            stroke="#cfae6c"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="22" cy="17" r="2.6" fill="#faf7f0" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
