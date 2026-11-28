import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import PaginaNoEncontrada from './PaginaNoEncontrada'
import { useSesion } from '../servicios/sesion'

jest.mock('../servicios/sesion', () => ({ useSesion: jest.fn() }))
jest.mock('../layouts/PublicoLayout', () => ({
    __esModule: true,
    default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}))

function navegarA(ruta: string) {
    return render(
        <MemoryRouter initialEntries={[ruta]}>
            <Routes>
                <Route path="/explorar" element={<p>Explorar</p>} />
                <Route path="*" element={<PaginaNoEncontrada />} />
            </Routes>
        </MemoryRouter>,
    )
}

describe('PaginaNoEncontrada', () => {
    test('una ruta inexistente muestra la página 404 con la dirección pedida', () => {
        ;(useSesion as jest.Mock).mockReturnValue(null)
        navegarA('/ruta-que-no-existe')

        expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()
        expect(screen.getByText('/ruta-que-no-existe')).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/explorar')
    })

    test('con sesión, el botón lleva a la pantalla de inicio de su rol', () => {
        ;(useSesion as jest.Mock).mockReturnValue({ id: '1', rol: 'administrador' })
        navegarA('/otra-ruta')

        expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/panel-administracion')
    })

    test('una ruta existente no muestra la página 404', () => {
        ;(useSesion as jest.Mock).mockReturnValue(null)
        navegarA('/explorar')

        expect(screen.queryByText('Página no encontrada')).not.toBeInTheDocument()
    })
})
