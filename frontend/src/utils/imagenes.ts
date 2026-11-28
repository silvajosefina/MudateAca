// Ancho en píxeles que se le pide a Cloudinary según dónde se muestra cada foto.
// Las fotos originales pesan hasta ~1 MB; con estos anchos bajan a 20-220 KB.
export const ANCHO_IMAGEN = {
    miniatura: 400,
    tarjeta: 600,
    detalle: 1200,
    completa: 1600,
} as const

const MARCA_CLOUDINARY = '/image/upload/'

// Agrega la transformación de Cloudinary: formato y calidad automáticos (WebP o AVIF si el
// navegador los acepta) y un ancho máximo, sin agrandar fotos más chicas (c_limit).
// Las URL que no son de Cloudinary (archivos locales o fotos recién elegidas) quedan igual.
export function imagenOptimizada(url: string | undefined, ancho: number): string {
    if (!url) return ''
    const posicion = url.indexOf(MARCA_CLOUDINARY)
    if (!url.includes('res.cloudinary.com') || posicion === -1) return url
    const resto = url.slice(posicion + MARCA_CLOUDINARY.length)
    if (resto.startsWith('f_auto') || resto.startsWith('c_') || resto.startsWith('w_')) return url
    return `${url.slice(0, posicion + MARCA_CLOUDINARY.length)}f_auto,q_auto,c_limit,w_${ancho}/${resto}`
}
