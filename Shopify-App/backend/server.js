require("dotenv").config()
const express  =  require("express")
const cros  =  require("cors");
const mongoose =  require("mongoose");
const Shop =  require("../backend/model/ShopSchema")


const app  =  express()
app.use(express.json())

app.use(cros())

const PROT =  4000
const MONGODB_URL  =  process.env.MONGODB_URL

app.get("/", (req,res) => {
    res.send("<h1>Hello</h1>")
})



app.post("/save-message", async (req, res) => {
  try {
    const { shop, message } = req.body;

    const savedShop = await Shop.findOneAndUpdate(
      { shop },
      { postPurchaseMessage: message },
      { new: true, upsert: true }
    );

    res.status(200).json({
      success: true,
      data: savedShop
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
});

// app.get("/get-message", async (req, res) => {
//   try {
//     const { shop } = req.query;

//     if (!shop) {
//       return res.status(400).json({
//         success: false,
//         message: "Shop is required"
//       });
//     }

//     const data = await Shop.findOne({ shop });

//     res.status(200).json({
//       success: true,
//       message: data?.postPurchaseMessage || "Thank you for your order!"
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       success: false,
//       message: "Server error"
//     });
//   }
// });


app.get("/get-message", async (req, res) => {
  try {
    const { shop } = req.query;

    if (!shop) {
      return res.status(400).json({
        success: false,
        message: "shop query is required"
      });
    }

    const shopData = await Shop.findOne({ shop });

    res.status(200).json({
      success: true,
      data: shopData
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});


app.listen(PROT, () => {
    console.log("server running from http://localhost:4000")
    mongoose.connect(MONGODB_URL).then(() => (
        console.log("mongoose connected")
    )).catch(() => {
        console.log("mongoose disconnected")
    })
})