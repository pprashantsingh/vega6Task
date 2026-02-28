const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  title: String,
  image: String,
  description: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  comments: [
  {
    message: String,
    replies: [
      {
        message: String
      }
    ]
  }
]
});

module.exports = mongoose.model("Blog", blogSchema);