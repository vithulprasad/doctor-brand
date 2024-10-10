const { authentication } = require("../verification/authenticate.js");

module.exports = (app) => {
  const permissions = require("../controllers/permissions.controller.js");

  var router = require("express").Router();

  // create permission
  router.post("/create_permission", authentication, permissions.create);

  // Retrieve all permissions
  router.get("/getPermissions", authentication, permissions.findAll);


   // Retrieve all permissions
   router.get("/getPermissionsWithRoleId/:id", authentication, permissions.findAllWithRoleId);


  // Retrieve all permissions with status
  router.get(
    "/getPermissionsWithStatus",
    authentication,
    permissions.findAllWithStatus
  );

  // Retrieve a single permission
  router.get("/getPermission/:id", authentication, permissions.findOne);

  // Retrieve a single permission
  router.get("/getPermissionWithRoleId/:id", authentication, permissions.findOneWithRoleId);


  // Update a permission with id
  router.post("/editPermission", authentication, permissions.update);

  //Inactive a permission
  router.post("/inActivePermission", authentication, permissions.updateStatus);

  // // Delete a permission with id
  router.delete("/delete_permissions", authentication, permissions.delete);

  app.use("/api", router);
};
