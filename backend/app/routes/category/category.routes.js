const { authentication } = require("../../verification/authenticate.js");

module.exports = (app) => {
  const category = require("../../controllers/category/category.controller.js");

  var router = require("express").Router();

  // create role
  router.post("/create_category", authentication, category.create);

  // Retrieve all role
  router.get("/getCategories", authentication, category.findAll);

  // Retrieve a single role
  router.get("/getCategory/:id", authentication, category.findOne);

  // Update a role with id
  router.post("/editCategory", authentication, category.update);


  // // Delete a role with id
  router.delete("/delete_category/:id", authentication, category.delete);

  app.use("/api", router);
};
