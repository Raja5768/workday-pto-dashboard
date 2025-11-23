const workdayService = require('../services/workdayService');

exports.getPtoBalances = async (req, res) => {
    try {
        const balances = await workdayService.getBalances();
        res.json(balances);
    } catch (error) {
        console.error('Error fetching balances:', error.message);
        res.status(500).json({ error: 'Failed to fetch PTO balances' });
    }
};

exports.getAbsences = async (req, res) => {
    try {
        const absences = await workdayService.getAbsences();
        res.json(absences);
    } catch (error) {
        console.error('Error fetching absences:', error.message);
        res.status(500).json({ error: 'Failed to fetch absences' });
    }
};

exports.requestTimeOff = async (req, res) => {
    try {
        const { startDate, endDate, absenceTypeId } = req.body;
        const result = await workdayService.submitTimeOffRequest({ startDate, endDate, absenceTypeId });
        res.json(result);
    } catch (error) {
        console.error('Error requesting time off:', error.message);
        res.status(500).json({ error: 'Failed to submit time off request' });
    }
};
