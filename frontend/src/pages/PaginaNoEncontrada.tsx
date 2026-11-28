import { Link, useLocation } from 'react-router'
import { MapPinOff } from 'lucide-react'
import PublicoLayout from '../layouts/PublicoLayout'
import { useSesion } from '../servicios/sesion'
import { rutaDeInicio } from '../utils/rutas'

// Se muestra para cualquier dirección que no coincide con una pantalla de la aplicación.
function PaginaNoEncontrada() {
    const sesion = useSesion()
    const { pathname } = useLocation()

    return (
        <PublicoLayout>
            <div className="bg-surface rounded-2xl shadow-card p-8 sm:p-12 text-center max-w-xl mx-auto my-8">
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-subtle text-primary mb-4">
                    <MapPinOff className="w-7 h-7" aria-hidden="true" />
                </span>
                <p className="text-sm font-semibold text-muted mb-1">Error 404</p>
                <h1 className="text-xl sm:text-2xl font-heading font-semibold text-foreground mb-2">
                    Página no encontrada
                </h1>
                <p className="text-sm text-muted mb-1">
                    La dirección que buscás no existe o cambió. Revisá que esté bien escrita o volvé al inicio.
                </p>
                <p className="text-xs text-muted mb-6 break-all">
                    <code>{pathname}</code>
                </p>
                <Link
                    to={rutaDeInicio(sesion?.rol)}
                    className="inline-block bg-primary hover:bg-primary-hover text-surface font-heading font-semibold rounded-lg px-5 py-2.5 transition-colors cursor-pointer"
                >
                    Volver al inicio
                </Link>
            </div>
        </PublicoLayout>
    )
}

export default PaginaNoEncontrada
