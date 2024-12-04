import localFont from "next/font/local";
import "./globals.css";

// const geistSans = localFont({
//   src: "./fonts/GeistVF.woff",
//   variable: "--font-geist-sans",
//   weight: "100 900",
// });
// const geistMono = localFont({
//   src: "./fonts/GeistMonoVF.woff",
//   variable: "--font-geist-mono",
//   weight: "100 900",
// });


const romelio = localFont({
  src: "./fonts/Romelio.ttf",
  variable: "--font-romelio",
  weight: "100 900",
})

const amigo = localFont({
  src: "./fonts/Hybi11AmigoRegular.ttf",
  variable: "--font-amigo",
  weight: "100 900"
})


export const metadata = {
  title: "Nanmma",
  description: "Network of all Malayalee Muslim communities in North America",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body className={`${romelio.variable} ${amigo.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

// className={`${geistSans.variable} ${geistMono.variable} antialiased`}
