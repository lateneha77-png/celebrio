const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  event: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  venue: {
    type: String,
    required: true
  },
  guests: {
    type: Number,
    required: true
  },
  requirements: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Booking", bookingSchema);