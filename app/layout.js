import './globals.css';
import '@fontsource/comfortaa/latin-400.css';
import '@fontsource/comfortaa/latin-700.css';
import '@fontsource/comfortaa/cyrillic-400.css';
import '@fontsource/comfortaa/cyrillic-700.css';
import '@fontsource/montserrat/latin-800.css';
import '@fontsource/montserrat/cyrillic-800.css';

export const metadata = {
  title: 'Зимнее приглашение',
  description: 'Приглашение на зимнее свидание',
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#fbeef7' };

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
