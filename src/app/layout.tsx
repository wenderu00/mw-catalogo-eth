import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import "./tema.css";
import { cn } from "@/lib/utils";
import { ThemeScript } from "@/components/ui/theme-toggle";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MotionProvider } from "@/components/ui/motion-provider";
import { Toaster } from "@/components/ui/toast";
import { Clarity } from "@/components/ui/clarity";

const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-sans" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-bricolage" });

export const metadata: Metadata = {
  title: "Catálogo Ethereum — conceitos explicados",
  description: "Um catálogo didático, em português, dos conceitos que fazem o Ethereum funcionar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={cn("antialiased", bricolage.variable, plexSans.variable, plexMono.variable)}
    >
      <head>
        <ThemeScript />
      </head>
      <body>
        <MotionProvider>
          <TooltipProvider>
            {children}
            <Toaster />
          </TooltipProvider>
        </MotionProvider>
        <Clarity id="zpkmjaxj6g" dominio="ethereum.marciowendell.com.br" />
      </body>
    </html>
  );
}
