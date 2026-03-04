import { useTicketStore } from '../store/useTicketStore';

export default function Dashboard() {
    const { ticketsEmittedToday, turn, ticketsAvailable } = useTicketStore();

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 border border-gray-200 border-l-4 border-l-primary-500">
                    <h3 className="text-sm font-medium text-secondary-500 uppercase">Tickets Emitidos Hoy</h3>
                    <p className="mt-2 text-3xl font-bold text-secondary-900">{ticketsEmittedToday}</p>
                </div>

                <div className="bg-white p-6 border border-gray-200 border-l-4 border-l-success-500">
                    <h3 className="text-sm font-medium text-secondary-500 uppercase">Turno Actual</h3>
                    <p className="mt-2 text-3xl font-bold text-secondary-900">{turn}</p>
                </div>

                <div className="bg-white p-6 border border-gray-200 border-l-4 border-l-danger-500">
                    <h3 className="text-sm font-medium text-secondary-500 uppercase">Tickets Disponibles</h3>
                    <p className="mt-2 text-3xl font-bold text-secondary-900">{ticketsAvailable}</p>
                </div>
            </div>
        </div>
    );
}
