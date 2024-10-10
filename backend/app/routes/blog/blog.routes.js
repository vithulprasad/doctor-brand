const { authentication } = require("../../verification/authenticate.js");

module.exports = (app) => {
  const blog = require("../../controllers/blog/blog.controller.js");

  var router = require("express").Router();

  // create blog
  router.post("/create_blog", authentication, blog.create);

  // Retrieve all blog
  router.get("/getBlogs", authentication, blog.findAll);

  // Retrieve a single blog
  router.get("/getBlog/:id", authentication, blog.findOne);

  // Update a blog with id
  router.post("/editBlog", authentication, blog.update);


  // // Delete a blog with id
  router.delete("/delete_blog/:id", authentication, blog.delete);

  app.use("/api", router);
};
