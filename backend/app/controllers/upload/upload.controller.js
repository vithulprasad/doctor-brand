const db = require("../../models");
const Upload = db.upload;
const Op = db.Sequelize.Op;
const { verifyToken } = require("../../utils/jwt.util");

exports.create = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode) {
      data = {
        file: req.file.path,
        filename: req.file.filename,
        author: req.body.author,
        altname: "",
      };
      let file = await Upload.create(data);
      return res.json({
        data: file,
        message: "Files uploaded succesfully",
        statusCode: 200,
      });
    } else {
      return res.json({
        message: "Unauthorized",
        statusCode: 400,
      });
    }
  } catch (error) {
    console.log(error);
    return res.json({
      message: "Something went wrong",
      statusCode: 400,
    });
  }
};

exports.findAll = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode) {
      let files = await Upload.findAll({
        order: [['created_at', 'DESC']],
      });
      if (files) {
        return res.json({
          data: files,
          message: "Successfully get files",
          statusCode: 200,
        });
      }
      return res.status(500).send({
        statusCode: 400,
        message: err.message || "Some error occurred while retrieving files.",
      });
    } else {
      return res.json({
        message: "Unauthorized",
        statusCode: 400,
      });
    }
  } catch (error) {
    console.log(error);
    return res.json({
      message: "Some error occurred while retrieving files.",
      statusCode: 400,
    });
  }
};

exports.findOne = async (req, res) => {
  const id = req.params.id;
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode) {
      const file = await Upload.findByPk(id);

      if (file) {
        return res.json({
          data: file,
          message: "Successfully get file.",
          statusCode: 200,
        });
      }
      return res.json({
        message: "Failed get file details.",
        statusCode: 400,
      });
    } else {
      return res.json({
        message: "Unauthorized",
        statusCode: 400,
      });
    }
  } catch (error) {
    console.log(error);
    return res.json({
      message: "Something went wrong",
      statusCode: 400,
    });
  }
};

exports.update = async(req, res) => {
  const id = req?.body?.id;
await  Upload.update({
  file: req?.file?.path,
  filename:req?.body?.filename,
  altname:req?.body?.altname,
},  {
    where: { id: id },
  })
    .then(() => {
      return res.json({
        message: "File was updated successfully.",
        statusCode: 200,
      });
     
    })
    .catch((err) => {
      return res.json({
        message: "Failed to update.",
        statusCode: 500,
      });
     
    });
};
