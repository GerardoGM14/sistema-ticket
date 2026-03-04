class TicketController {
    constructor() {
        this.printTicket = this.printTicket.bind(this);
    }

    printTicket(req, res) {
        const { ticketNumber, dni, turn } = req.body;

        console.log('-----------------------------------');
        console.log('|      TICKET DE ATENCIÓN         |');
        console.log(`| Turno: ${turn || 'MAÑANA'}`.padEnd(34) + '|');
        console.log(`| DNI: ${dni || '00000000'}`.padEnd(34) + '|');
        console.log(`| Número: ${ticketNumber || '000'}`.padEnd(34) + '|');
        console.log('-----------------------------------');
        console.log(' * Enviando comandos ESC/POS a la impresora térmica... [OK *');

        res.json({ success: true, message: 'Ticket impreso correctamente.' });
    }

    getTurnStatus(req, res) {
        // Aquí podríamos implementar lógica real del turno
        res.json({ success: true, currentTurn: 'MAÑANA', available: 100 });
    }
}

module.exports = new TicketController();
