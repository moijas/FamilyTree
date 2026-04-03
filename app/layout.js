import './globals.css'

export const metadata = {
  title: 'Family Tree - Connect with Your Family History',
  description: 'A beautiful and modern family tree application to connect with your family history',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}