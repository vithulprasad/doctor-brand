const { authentication } = require("../verification/authenticate.js");


module.exports = (app) => {
  const role = require("../controllers/role.controller.js");

  var router = require("express").Router();

  // create role
  router.post("/create_role",authentication, role.create);

  // Retrieve all role
  router.get("/getRoles",authentication,role.findAll);

    // Retrieve all role with status
    router.get("/getRolesWithStatus",authentication,role.findAllWithStatus);

  // Retrieve a single role
  router.get("/getRole/:id",authentication,role.findOne);

  // Update a role with id
  router.post("/editRole",authentication, role.update);

  //Inactive a role
  router.get("/inActiveRole/:id",authentication, role.updateStatus);

  // // Delete a role with id
  router.delete("/delete_role/:id",authentication, role.delete);

  // // Delete all Tutorials
  // router.delete("/", tutorials.deleteAll);

  app.use("/api", router);
};
