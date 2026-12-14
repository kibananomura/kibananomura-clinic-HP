import type { Metadata } from "next";
import WifiClient from "./WifiClient";

export const metadata: Metadata = {
  title: "無料Wi-Fiのつなぎ方（見本） | 木花のむら診療所",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <WifiClient />;
}
