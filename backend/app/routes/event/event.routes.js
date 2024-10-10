const { authentication } = require("../../verification/authenticate.js");

module.exports = (app) => {
  const event = require("../../controllers/event/event.controller.js");

  var router = require("express").Router();

  // create role
  router.post("/create_event", authentication, event.create);

  // Retrieve all role
  router.get("/getEvents", authentication, event.findAll);

  // Retrieve a single role
  router.get("/getEvent/:id", authentication, event.findOne);

  // Update a role with id
  router.post("/editEvent", authentication, event.update);


  // // Delete a role with id
  router.delete("/delete_event/:id", authentication, event.delete);

  app.use("/api", router);
};
