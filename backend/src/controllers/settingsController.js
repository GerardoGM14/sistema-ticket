class SettingsController {
    constructor() {
        this.limits = {
            morning: 100,
            afternoon: 100,
            night: 50
        };
        this.printerUrl = 'http://localhost:3001/api/print';
    }

    getSettings = (req, res) => {
        res.json({
            success: true,
            data: { limits: this.limits, printerUrl: this.printerUrl }
        });
    }

    updateSettings = (req, res) => {
        const { limits, printerUrl } = req.body;
        if (limits) this.limits = limits;
        if (printerUrl) this.printerUrl = printerUrl;

        res.json({ success: true, message: 'Configuraciones actualizadas', data: { limits: this.limits, printerUrl: this.printerUrl } });
    }
}

module.exports = new SettingsController();
