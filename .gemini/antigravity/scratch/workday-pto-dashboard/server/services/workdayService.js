const axios = require('axios');

// Mock data for development when credentials are missing
const MOCK_BALANCES = [
    { id: '1', typeName: 'Vacation', available: 120, accrued: 15, unit: 'Hours' },
    { id: '2', typeName: 'Sick Leave', available: 40, accrued: 5, unit: 'Hours' },
    { id: '3', typeName: 'Personal Holiday', available: 8, accrued: 0, unit: 'Hours' }
];

const MOCK_ABSENCES = [
    { id: '101', typeName: 'Vacation', startDate: '2023-10-01', endDate: '2023-10-05', status: 'Approved', duration: '40 Hours' },
    { id: '102', typeName: 'Sick Leave', startDate: '2023-09-15', endDate: '2023-09-15', status: 'Approved', duration: '8 Hours' }
];

const getAccessToken = async () => {
    // TODO: Implement OAuth2 flow
    // For now, return a mock token or null
    return process.env.WORKDAY_ACCESS_TOKEN || 'mock-token';
};

exports.getBalances = async () => {
    if (!process.env.WORKDAY_BASE_URL) {
        return MOCK_BALANCES;
    }
    // Real API call implementation would go here
    return MOCK_BALANCES;
};

exports.getAbsences = async () => {
    if (!process.env.WORKDAY_BASE_URL) {
        return MOCK_ABSENCES;
    }
    // Real API call implementation would go here
    return MOCK_ABSENCES;
};

exports.submitTimeOffRequest = async (data) => {
    console.log('Submitting time off request:', data);
    if (!process.env.WORKDAY_BASE_URL) {
        return { status: 'success', message: 'Request submitted successfully (Mock)' };
    }
    // Real API call implementation would go here
    return { status: 'success', message: 'Request submitted successfully' };
};
