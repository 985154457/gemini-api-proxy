module.exports = (req, res) => {
  res.status(200).json({ 
    message: 'Test works!',
    time: new Date().toISOString()
  });
};
