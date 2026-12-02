import { ImageResponse } from "next/og";
import React from "react";
import { readFile } from "fs/promises";
import { join } from "path";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const title = searchParams.get("title") || "De Rolê Produções";
    const date = searchParams.get("date") || "";
    const label = searchParams.get("label") || "";
    const city = searchParams.get("city") || "Brasil";
    const image = searchParams.get("image") || "";

    // Load the official De Rolê logo as base64 data URI
    let logoDataUri = "";
    try {
      const logoBuffer = await readFile(join(process.cwd(), "public", "logo.png"));
      logoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`;
    } catch {}

    let formattedDate = date;
    try {
      const d = new Date(date);
      if (!isNaN(d.getTime())) {
        formattedDate = d.toLocaleDateString("pt-BR", {
          day: "numeric",
          month: "long",
          year: "numeric",
        });
      }
    } catch {}

    return new ImageResponse(
      React.createElement(
        "div",
        {
          style: {
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#030611",
            backgroundImage: image
              ? `linear-gradient(to top, rgba(3, 6, 17, 0.95), rgba(3, 6, 17, 0.5)), url(${image})`
              : "radial-gradient(circle at 25% 25%, rgba(0, 149, 255, 0.2) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(29, 78, 216, 0.15) 0%, transparent 50%)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            padding: "60px",
            fontFamily: "sans-serif",
            color: "#ffffff",
          },
        },
        React.createElement(
          "div",
          { style: { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" } },
          React.createElement(
            "div",
            { style: { display: "flex", alignItems: "center", gap: "16px" } },
            React.createElement("img", {
              src: logoDataUri,
              width: 54,
              height: 54,
              style: {
                width: "54px",
                height: "54px",
                borderRadius: "16px",
                objectFit: "cover",
                boxShadow: "0 0 30px rgba(0, 149, 255, 0.5)",
              },
            }),
            React.createElement(
              "span",
              { style: { fontSize: "24px", fontWeight: 900, letterSpacing: "2px", color: "#ffffff" } },
              "DE ROLÊ ",
              React.createElement("span", { style: { color: "#3b82f6" } }, "PRODUÇÕES")
            )
          ),
          React.createElement(
            "div",
            {
              style: {
                backgroundColor: "rgba(30, 58, 138, 0.6)",
                border: "1px solid rgba(59, 130, 246, 0.4)",
                padding: "8px 20px",
                borderRadius: "9999px",
                fontSize: "16px",
                fontWeight: 700,
                color: "#60a5fa",
              },
            },
            city
          )
        ),
        React.createElement(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: "16px", maxWidth: "900px" } },
          formattedDate
            ? React.createElement(
                "div",
                {
                  style: {
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "#60a5fa",
                    textTransform: "uppercase",
                    letterSpacing: "4px",
                  },
                },
                formattedDate
              )
            : null,
          label
            ? React.createElement(
                "div",
                {
                  style: {
                    display: "flex",
                    backgroundColor: "rgba(37, 99, 235, 0.9)",
                    padding: "8px 22px",
                    borderRadius: "9999px",
                    fontSize: "18px",
                    fontWeight: 800,
                    color: "#ffffff",
                    textTransform: "uppercase",
                    letterSpacing: "3px",
                    boxShadow: "0 0 20px rgba(0, 149, 255, 0.4)",
                    alignSelf: "flex-start",
                  },
                },
                label
              )
            : null,
          React.createElement(
            "div",
            {
              style: {
                fontSize: "64px",
                fontWeight: 900,
                lineHeight: 1.05,
                color: "#ffffff",
                letterSpacing: "-1px",
              },
            },
            title
          )
        ),
        React.createElement(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(30, 58, 138, 0.6)",
              paddingTop: "24px",
              width: "100%",
            },
          },
          React.createElement(
            "span",
            { style: { fontSize: "18px", color: "#94a3b8", fontWeight: 600 } },
            "Garanta seu ingresso em derole.club"
          ),
          React.createElement(
            "span",
            {
              style: {
                fontSize: "18px",
                fontWeight: 800,
                color: "#3b82f6",
              },
            },
            "#VemProRolê"
          )
        )
      ),
      {
        width: 1200,
        height: 630,
        headers: {
          "Cache-Control": "public, max-age=86400, s-maxage=86400",
        },
      }
    );
  } catch {
    return new Response(`Failed to generate the image`, {
      status: 500,
    });
  }
}
