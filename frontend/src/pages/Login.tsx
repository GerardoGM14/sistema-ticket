export default function Login() {
    return (
        <div className="bg-white p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-secondary-900 mb-6">Iniciar Sesión</h2>
            <form className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-1">Usuario</label>
                    <input
                        type="text"
                        className="w-full px-4 py-2 border border-secondary-300 bg-secondary-50 text-secondary-900"
                        placeholder="Ingrese su usuario"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-1">Contraseña</label>
                    <input
                        type="password"
                        className="w-full px-4 py-2 border border-secondary-300 bg-secondary-50 text-secondary-900"
                        placeholder="••••••••"
                    />
                </div>
                <button
                    type="button"
                    className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 transition-colors"
                >
                    Ingresar
                </button>
            </form>
        </div>
    );
}
