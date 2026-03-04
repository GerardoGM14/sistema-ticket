import { useState, useRef } from 'react';
import { useTicketStore } from '../store/useTicketStore';
import { Printer, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Emission() {
    const { emitTicket, ticketsAvailable } = useTicketStore();
    const [dni, setDni] = useState('');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });
    const inputRef = useRef<HTMLInputElement>(null);

    const handleEmit = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!dni.trim()) return;

        setLoading(true);
        setStatus({ type: null, message: '' });

        // Call our store
        const result = await emitTicket(dni);

        if (result.success) {
            setStatus({
                type: 'success',
                message: `¡Ticket #${result.ticketNumber} emitido correctamente para DNI ${dni}!`
            });
            console.log(`Sending print command for ticket #${result.ticketNumber}`);
            setDni('');
        } else {
            setStatus({ type: 'error', message: result.error || 'Error al emitir ticket' });
        }

        setLoading(false);
        inputRef.current?.focus();
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white p-8 border border-gray-200">
                <h2 className="text-2xl font-bold text-secondary-900 mb-2">Emisión de Ticket</h2>
                <p className="text-secondary-600 mb-8">Escanea el DNI o ingresa el número manualmente para emitir un ticket.</p>

                <form onSubmit={handleEmit} className="flex gap-4 mb-8">
                    <input
                        ref={inputRef}
                        type="text"
                        value={dni}
                        onChange={(e) => setDni(e.target.value)}
                        disabled={loading || ticketsAvailable <= 0}
                        placeholder={ticketsAvailable > 0 ? "Número de DNI..." : "No hay tickets"}
                        className="flex-1 px-4 py-4 border border-secondary-300 bg-secondary-50 text-xl font-medium focus:ring-primary-500 focus:bg-white transition-colors"
                        autoFocus
                    />
                    <button
                        type="submit"
                        disabled={loading || !dni.trim() || ticketsAvailable <= 0}
                        className="bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-10 py-4 font-bold text-lg transition-colors flex items-center gap-2"
                    >
                        {loading ? 'Emitiendo...' : 'Emitir'}
                    </button>
                </form>

                {status.type && (
                    <div className={`p-4 mb-6 border flex items-start gap-4 ${status.type === 'success' ? 'bg-success-50 border-success-200' : 'bg-danger-50 border-danger-200'
                        }`}>
                        <div className={status.type === 'success' ? 'text-success-600' : 'text-danger-600'}>
                            {status.type === 'success' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                        </div>
                        <div>
                            <h4 className={`font-medium ${status.type === 'success' ? 'text-success-900' : 'text-danger-900'}`}>
                                {status.type === 'success' ? 'Éxito' : 'Error'}
                            </h4>
                            <p className={status.type === 'success' ? 'text-success-700' : 'text-danger-700'}>
                                {status.message}
                            </p>
                        </div>
                    </div>
                )}

                <div className="p-4 bg-primary-50 border border-primary-100 flex items-start gap-4 mt-8">
                    <div className="text-primary-600">
                        <Printer size={24} />
                    </div>
                    <div>
                        <h4 className="font-medium text-primary-900">Impresora conectada</h4>
                        <p className="text-sm text-primary-700">El sistema está listo para imprimir el siguiente ticket en el puerto configurado.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
