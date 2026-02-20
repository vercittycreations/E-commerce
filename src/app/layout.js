import { Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { AdminProvider } from '@/context/AdminContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Local Shop - Your Neighborhood Store Online',
  description: 'Shop quality products from your local store. Fast delivery, easy returns, and great prices.',
  keywords: 'local shop, online shopping, ecommerce, products, delivery',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CartProvider>
          <AdminProvider>
            {children}
          </AdminProvider>
        </CartProvider>
      </body>
    </html>
  );
}