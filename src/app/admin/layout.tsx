import type { Metadata, Viewport } from "next";
import InstallCrm from "./InstallCrm";

export const metadata: Metadata = {
  title: "Supraja Infracon CRM",
  manifest: "/crm-app/manifest.webmanifest",
  icons: {
    icon: "/crm-app/icon-192.png",
    apple: "/crm-app/icon-192.png",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1633",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <><InstallCrm />{children}</>;
}
