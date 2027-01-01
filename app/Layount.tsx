import type { Metadata } from "next";
import "@livekit/components-styles";
import "./globals.css";

export const metadata: Metadata = {
  title: "MeetPro — سىنلىق يىغىن",
  description: "ئۇيغۇرچە كەسپىي سىنلىق يىغىن سۇپىسى"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ug" dir="rtl"><body>{children}</body></html>;
}
