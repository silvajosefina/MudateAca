import { ANCHO_IMAGEN, imagenOptimizada } from './imagenes'

const FOTO = 'https://res.cloudinary.com/demo/image/upload/v1/publicaciones/foto.jpg'

describe('imagenOptimizada', () => {
    test('pide a Cloudinary formato y calidad automáticos con el ancho indicado', () => {
        expect(imagenOptimizada(FOTO, ANCHO_IMAGEN.detalle)).toBe(
            'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,c_limit,w_1200/v1/publicaciones/foto.jpg',
        )
    })

    test('no repite la transformación si la URL ya la tiene', () => {
        const optimizada = imagenOptimizada(FOTO, ANCHO_IMAGEN.tarjeta)
        expect(imagenOptimizada(optimizada, ANCHO_IMAGEN.detalle)).toBe(optimizada)
    })

    test('deja igual las fotos que no son de Cloudinary', () => {
        expect(imagenOptimizada('/media/publicaciones/foto.jpg', 600)).toBe('/media/publicaciones/foto.jpg')
        expect(imagenOptimizada('data:image/png;base64,AAAA', 600)).toBe('data:image/png;base64,AAAA')
    })

    test('sin URL devuelve una cadena vacía', () => {
        expect(imagenOptimizada(undefined, 600)).toBe('')
    })
})
