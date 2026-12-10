import { Head } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';

/**
 * Halaman kosong putih sementara untuk route yang belum diisi.
 */
export default function ModulePlaceholder({ moduleTitle = 'Halaman' }) {
    return (
        <MainLayout>
            <Head title={`${moduleTitle} — PT JIAN MACHINERY INDONESIA`} />
            <section className="min-h-[75vh] bg-white" aria-label={moduleTitle} />
        </MainLayout>
    );
}
