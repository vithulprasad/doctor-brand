const { authentication } = require("../verification/authenticate.js");

module.exports = (app) => {
    const contact = require("../controllers/form.controller.js");
  
    var router = require("express").Router();
  
    router.post("/submit-contact", contact.create);
    router.post("/submit-subscription-email", contact.subscriptionFormEmail);
  
    app.use("/api", router);
};

