// Progress analytics stub - return simple charts data
exports.progress = async (req, res) => {
  res.json({ labels: ['Week 1','Week 2','Week 3'], data: [10, 40, 70] });
};
