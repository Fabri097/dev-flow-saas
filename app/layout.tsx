import { Providers } from '@/src/store/Providers';
import { Sidebar } from '@/src/components/Sidebar';
import '../src/styles/globals.scss';
import '../src/styles/sidebar.scss';
import '../src/styles/board.scss';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Providers>
          <div className="app-layout">
            <Sidebar />
            <main className="app-main">
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
