const express = require("express");
const urlRoute = require("./Routes/url");
const userRoute = require("./Routes/user")
const path = require("path");
const URL = require("./Model/url");
const cookieParser = require("cookie-parser")
const staticRoute = require("./Routes/staticRoute")
const { connectMongoDB } = require("./connect");
const {restrictToLoggedinUserOnly , checkAuth} = require("./Middlewares/auth")
const app = express();
const PORT = 8002;

connectMongoDB("mongodb://localhost:27017/short-url").then(() =>
  console.log("connected to mongodb successfully..."),
);

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));



app.use(express.urlencoded({extended: false}));
app.use(express.json());
app.use(cookieParser());


app.use("/url", restrictToLoggedinUserOnly,urlRoute);
app.use("/user",userRoute);
app.use("/" ,checkAuth , staticRoute);

app.get("/url/:shortId", async (req, res) => {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push: {
        visitHistory: { timeStamp: Date.now() },
      },
    },
  );
  res.redirect(entry.redirectURL);
});

app.listen(PORT, () => console.log(`Server started at PORT ${PORT}`));
