import './globals.css';
export const metadata = { title: 'Shoes Box | Gestión', description: 'Inventario, ventas y cartera Shoes Box' };
export const viewport = { themeColor: '#262626', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }) {
 return <html lang="es"><head><link rel="manifest" href="/manifest.json"/><link rel="icon" type="image/png" href="/iconoapp.png"/><link rel="apple-touch-icon" href="/iconoapp.png"/></head><body>{children}</body></html>;
}