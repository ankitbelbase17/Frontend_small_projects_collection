const URL = require("../Model/url");

async function handleGenerateNewShortURL(req, res) {
  const { nanoid } = await import("nanoid");
  const body = req.body;
  if (!body.url)
    return res.status(404).json({
      error: " url is Required",
    });
  const shortID = nanoid(8);
  await URL.create({
    shortId: shortID,
    redirectURL: body.url,
    visitHistory: [],
    createdBy: req.user._id,
  });
  return res.render("home" , {
    id: shortID
  })
  
}

async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId;
  const result = await URL.findOne({
    shortId,
  });
  return res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

async function handleDeleteById(req ,res){
 const {shortId} = req.body;
 const result = await URL.deleteOne({shortId});
 res.status(200).json({message:"Deletion performed successfully"});
}

module.exports = {
  handleGenerateNewShortURL,
  handleGetAnalytics,
  handleDeleteById,
  
};
