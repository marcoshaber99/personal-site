import localFont from "next/font/local";

export const ppEditorialNew = localFont({
  src: [
    {
      path: "../app/fonts/PPEditorialNew-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../app/fonts/PPEditorialNew-Italic.otf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-pp-editorial-new",
});
