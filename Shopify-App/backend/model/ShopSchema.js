const mongoose  =  require("mongoose");

const ShopSchema  =  new mongoose.Schema({
      shop: { type: String, required: true, unique: true },
  installedAt: { type: Date, default: Date.now },
  postPurchaseMessage: { type: String, default: "Thank you for your order!" }
})

module.exports =  mongoose.model("Shop", ShopSchema)