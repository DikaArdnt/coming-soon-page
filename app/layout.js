import "@/styles/app.scss";

/**
 * Metadata for the Greyrat website.
 * Includes title, description, site name, URL, icons, and Open Graph settings.
 * @type {import("next").Metadata}
 */
export const metadata = {
  title: "Greyrat - Coming Soon",
  description: "Coming Soon",
  siteName: "Greyrat",
  url: "https://greyrat.me",
  type: "website",

  icons: {
    icon: "/favicon.png",
  },

  metadataBase: new URL("https://greyrat.me"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    images: "/ogimage.png",
  },
  twitter: {
    card: "summary_large_image",
    images: "/ogimage.png",
  }
};

const GreyratApp = ({ children }) => {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
export default GreyratApp;