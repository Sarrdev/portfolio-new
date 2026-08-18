import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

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
          background: "#16140f",
          color: "#f5f2ea",
          fontSize: 30,
          fontWeight: 600,
          letterSpacing: -1,
        }}
      >
        {profile.initials}
      </div>
    ),
    { ...size }
  );
}
