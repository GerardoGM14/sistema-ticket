import { useState } from 'react';
import { useTicketStore } from '../store/useTicketStore';

export default function Settings() {
    const { limits, setLimits } = useTicketStore();
    const [localLimits, setLocalLimits] = useState(limits);
    const [saved, setSaved] = useState(false);
    const [printUrl, setPrintUrl] = useState('http://localhost:3001/api/print');

    const handleSaveLimits = () => {
        setLimits(localLimits);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const handleTestPrint = async () => {
        try {
            const res = await fetch(printUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ticketNumber: 999, dni: 'PRUEBA', turn: 'PRUEBA' })
            });
            if (res.ok) {
                alert('Impresión de prueba enviada correctamente al backend.');
            } else {
                alert('Error conectando con la impresora (backend HTTP).');
            }
        } catch (e) {
            alert('Error de conexión. ¿Está el backend encendido y ejecutándose en el puerto correcto?');
        }
    };

    return (
        <div className="max-w-4xl space-y-6">
            <div className="bg-white p-6 border border-gray-200">
                <h2 className="text-xl font-bold text-secondary-900 mb-6">Configuraciones</h2>

                <div className="space-y-10">
                    {/* Límite de Tickets */}
                    <section>
                        <h3 className="text-lg font-medium text-secondary-800 mb-4 border-b border-gray-100 pb-2">Límites por Turno</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-secondary-700 mb-1">Mañana (06:00 - 14:00)</label>
                                <input
                                    type="number"
                                    value={localLimits.morning}
                                    onChange={(e) => setLocalLimits({ ...localLimits, morning: parseInt(e.target.value) || 0 })}
                                    className="w-full px-4 py-2 border border-secondary-300 bg-secondary-50 focus:bg-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-secondary-700 mb-1">Tarde (14:00 - 22:00)</label>
                                <input
                                    type="number"
                                    value={localLimits.afternoon}
                                    onChange={(e) => setLocalLimits({ ...localLimits, afternoon: parseInt(e.target.value) || 0 })}
                                    className="w-full px-4 py-2 border border-secondary-300 bg-secondary-50 focus:bg-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-secondary-700 mb-1">Noche (22:00 - 06:00)</label>
                                <input
                                    type="number"
                                    value={localLimits.night}
                                    onChange={(e) => setLocalLimits({ ...localLimits, night: parseInt(e.target.value) || 0 })}
                                    className="w-full px-4 py-2 border border-secondary-300 bg-secondary-50 focus:bg-white"
                                />
                            </div>
                        </div>
                        <div className="mt-4 flex justify-end items-center gap-4">
                            {saved && <span className="text-success-600 text-sm font-medium">¡Guardado!</span>}
                            <button
                                onClick={handleSaveLimits}
                                className="bg-secondary-800 hover:bg-secondary-900 text-white font-medium px-6 py-2 transition-colors"
                            >
                                Guardar Límites
                            </button>
                        </div>
                    </section>

                    {/* Periféricos */}
                    <section>
                        <h3 className="text-lg font-medium text-secondary-800 mb-4 border-b border-gray-100 pb-2">Periféricos (Impresora)</h3>
                        <div className="grid grid-cols-1 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-secondary-700 mb-1">URL / IP del Backend de Impresión</label>
                                <input
                                    type="text"
                                    value={printUrl}
                                    onChange={(e) => setPrintUrl(e.target.value)}
                                    className="w-full xl:w-2/3 px-4 py-2 border border-secondary-300 bg-secondary-50 focus:bg-white font-mono text-sm"
                                />
                                <p className="mt-1 text-xs text-secondary-500">Ruta para el envío de comandos ESC/POS vía API local.</p>
                            </div>
                            <div className="flex justify-end gap-2 mt-2">
                                <button
                                    onClick={handleTestPrint}
                                    className="bg-white border border-secondary-300 hover:bg-secondary-50 text-secondary-700 font-medium px-4 py-2 transition-colors"
                                >
                                    Probar Impresión
                                </button>
                                <button className="bg-secondary-800 hover:bg-secondary-900 text-white font-medium px-6 py-2 transition-colors">
                                    Guardar Impresora
                                </button>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
