module.exports = (app) => {
  const pages = require("../controllers/pages.controller.js");

  var router = require("express").Router();

  // Create a new Page
  router.post("/addpage", pages.create);

  // Retrieve all Pages
  router.get("/listpages", pages.findAll);

  // Retrieve all Pages
  router.get("/published/:id", pages.findOneWithPageName);

  // Retrieve a single Page with id
  router.get("/page/:id", pages.findOne);

  // Update a Page with id
  router.post("/editpage", pages.update);

  // Delete a Tutorial with id
  // router.delete("/:id", tutorials.delete);

  // Delete all Tutorials
  // router.delete("/", tutorials.deleteAll);

  app.use("/api", router);
};
