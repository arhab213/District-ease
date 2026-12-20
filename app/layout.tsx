import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Geist } from "next/font/google";
import { cn } from "cn";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({ children }: Readonly<{children:React.ReactNode}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "font-sans", geist.variable)}
    >
      <body className="min-h-full flex flex-col">
        <TooltipProvider>
          {children}
        </TooltipProvider>
        </body>
    </html>
  );
}
