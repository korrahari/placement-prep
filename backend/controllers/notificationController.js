// Simple notifications stub
const notifications = [];
exports.list = async (req, res) => { res.json(notifications); };
exports.create = async (req, res) => { const n = { id: notifications.length+1, ...req.body }; notifications.push(n); res.json(n); };
