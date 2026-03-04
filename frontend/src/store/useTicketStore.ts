import { create } from 'zustand';

interface TicketStore {
    turn: 'MAÑANA' | 'TARDE' | 'NOCHE';
    ticketsAvailable: number;
    ticketsEmittedToday: number;
    limits: {
        morning: number;
        afternoon: number;
        night: number;
    };
    setLimits: (limits: Partial<TicketStore['limits']>) => void;
    emitTicket: (dni: string) => Promise<{ success: boolean; ticketNumber?: number; error?: string }>;
}

export const useTicketStore = create<TicketStore>((set, get) => ({
    turn: 'MAÑANA',
    ticketsAvailable: 100,
    ticketsEmittedToday: 142,
    limits: {
        morning: 100,
        afternoon: 100,
        night: 50,
    },
    setLimits: (newLimits) => set((state) => ({ limits: { ...state.limits, ...newLimits } })),
    emitTicket: async (dni) => {
        const { ticketsAvailable, ticketsEmittedToday } = get();

        if (ticketsAvailable <= 0) {
            return { success: false, error: 'No hay tickets disponibles para el turno actual' };
        }

        // Simulando llamada a API
        await new Promise(resolve => setTimeout(resolve, 500));

        const newTicketNumber = ticketsEmittedToday + 1;

        set({
            ticketsAvailable: ticketsAvailable - 1,
            ticketsEmittedToday: newTicketNumber
        });

        return { success: true, ticketNumber: newTicketNumber };
    }
}));
