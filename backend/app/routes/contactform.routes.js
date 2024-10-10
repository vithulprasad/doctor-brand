module.exports = (app) => {
  const contactform = require("../controllers/contactform.controller.js");

  var router = require("express").Router();

  // savecontactform
  router.post("/savecontactform", contactform.create);

  app.use("/api", router);
};
