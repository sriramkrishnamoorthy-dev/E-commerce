import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider } from 'antd';
import ReduxProvider from '@/components/providers/ReduxProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ShopHub - Your Online Shopping Destination',
  description: 'Discover quality products across electronics, fashion, home & living, and more at ShopHub.',
  keywords: 'ecommerce, online shopping, electronics, fashion, home decor',
  openGraph: {
    title: 'ShopHub - Your Online Shopping Destination',
    description: 'Discover quality products across electronics, fashion, home & living, and more.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <ReduxProvider>
            <AntdRegistry>
              <ConfigProvider
                theme={{
                  token: {
                    colorPrimary: '#0284c7',
                    borderRadius: 8,
                  },
                }}
              >
                <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
                  <Header />
                  <main className="flex-1">{children}</main>
                  <Footer />
                </div>
              </ConfigProvider>
            </AntdRegistry>
          </ReduxProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
