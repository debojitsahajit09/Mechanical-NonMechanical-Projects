import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CareDataProvider } from "@/context/CareDataContext";
import { ControlsProvider } from "@/context/ControlsContext";
import { Sidebar } from "@/components/layout/Sidebar";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { Header } from "@/components/layout/Header";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const metadata: Metadata = { title: "C.A.R.E Guardian", description: "Premium caregiver command center for the C.A.R.E assistive wheelchair" };
export default function RootLayout({children}:{children:React.ReactNode}){ return <html lang="en" className={inter.variable}><body><CareDataProvider><ControlsProvider><div className="guardian-shell"><Sidebar/><div className="guardian-main"><Header/><main>{children}</main></div></div><MobileNavigation/></ControlsProvider></CareDataProvider></body></html> }
