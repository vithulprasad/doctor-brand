const { authentication } = require("../../verification/authenticate.js");
const multer = require("multer");
module.exports = (app) => {
  const uploadfile = require("../../controllers/upload/upload.controller.js");

  var router = require("express").Router();
  var storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "./uploads");
    },
    filename: function (req, file, cb) {
      cb(null, file.originalname);
    },
  });
  var upload = multer({ storage: storage });
  // create file
  router.post(
    "/upload",
    authentication,
    upload.single("file"),
    uploadfile.create
  );

  // Retrieve all files
  router.get("/getFiles", authentication, uploadfile.findAll);

  // Retrieve a single file
  router.get("/getFile/:id", authentication, uploadfile.findOne);

  // Update a file with id
    router.post("/editFile", authentication,upload.single('file'), uploadfile.update);

  //Inactive a role
  //   router.post("/inActiveModule/:id", authentication, modules.updateStatus);

  // Delete a role with id
  //   router.delete("/delete_module/:id", authentication, modules.delete);

  app.use("/api", router);
};
