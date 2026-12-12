// Perkecil foto di browser (maks. 1200 px) supaya aman disimpan di mode preview.
export function resizeImage(file, max = 1200, quality = 0.85) {
    return new Promise((resolve, reject) => {
        if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return reject(new Error('Format harus JPG, PNG, atau WebP.'));
        if (file.size > 8 * 1024 * 1024) return reject(new Error('Ukuran file maksimal 8 MB.'));
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            const r = Math.min(1, max / Math.max(img.width, img.height));
            const c = document.createElement('canvas');
            c.width = Math.round(img.width * r);
            c.height = Math.round(img.height * r);
            const ctx = c.getContext('2d');
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, c.width, c.height);
            ctx.drawImage(img, 0, 0, c.width, c.height);
            URL.revokeObjectURL(url);
            resolve(c.toDataURL('image/jpeg', quality));
        };
        img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('File gambar tidak bisa dibaca.')); };
        img.src = url;
    });
}
