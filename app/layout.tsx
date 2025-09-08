import { Inter } from 'next/font/google';
import './globals.scss';
import Header from './components/layouts/Header';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='ja'>
      <body className={inter.className}>
        <Header />
        {children}
      </body>
    </html>
  );
}
