const express = require('express');
const router = express.Router();
const reviews = []; // temporary storage

// ✅ GET route (optional)
router.get('/', (req, res) => {
  res.json({ message: "Reviews route working" });
});


// ✅ ADD THIS POST ROUTE (IMPORTANT)
router.post('/', (req, res) => {
  console.log("Received review:", req.body);
  

  res.json({
    success: true,
    message: "Review submitted successfully"
  });
});

module.exports = router;