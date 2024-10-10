const { authentication } = require("../verification/authenticate.js");

module.exports = (app) => {
  const modules = require("../controllers/module.controller.js");

  var router = require("express").Router();

  // create role
  router.post("/create_module", authentication, modules.create);

  // Retrieve all role
  router.get("/getModules", authentication, modules.findAll);

  // Retrieve all role with status
  router.get(
    "/getModulesWithStatus",
    authentication,
    modules.findAllWithStatus
  );

  // Retrieve a single role
  router.get("/getModule/:id", authentication, modules.findOne);

  // Update a role with id
  router.post("/editModule", authentication, modules.update);

  //Inactive a role
  router.post("/inActiveModule/:id", authentication, modules.updateStatus);

  // // Delete a role with id
  router.delete("/delete_module/:id", authentication, modules.delete);

  app.use("/api", router);
};
