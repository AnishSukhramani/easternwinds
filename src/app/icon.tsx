import { ImageResponse } from "next/og";
import { MarkSvg } from "@/lib/mark";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export const dynamic = "force-static";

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
          background: "#000",
          borderRadius: 15,
        }}
      >
        <MarkSvg width={52} />
      </div>
    ),
    size,
  );
}
