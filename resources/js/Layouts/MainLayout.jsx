import Navbar from '../Components/Common/Navbar';
import Footer from '../Components/Common/Footer';

/**
 * Layout global untuk seluruh halaman Inertia PT Jian Machinery Indonesia.
 * Menggunakan latar belakang #F5F5F5 dengan vignette atas lembut sesuai Figma.
 */
export default function MainLayout({ children }) {
    return (
        <div className="relative flex min-h-screen flex-col bg-[#F5F5F5] text-[#3C3C3C]">
            {/* Top dark subtle vignette strip (Rectangle 4279) */}
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-x-0 top-0 z-40 h-36 bg-gradient-to-b from-[#3C3C3C]/22 via-[#3C3C3C]/6 to-transparent"
            />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}
