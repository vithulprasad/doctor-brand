const db = require("../../models");
const Blog = db.blog;
const Op = db.Sequelize.Op;
const { verifyToken } = require("../../utils/jwt.util");

exports.create = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      
        // const BlogData = {
        //   Blog_name: req.body.Blog_name.toLowerCase(),
        // };
        const Blog_data = await Blog.create(req.body);
        return res.json({
          data: Blog_data,
          message: "Blog created successfully.",
          statusCode: 200,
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
    if (decode.role === "admin") {
      let Blog_data = await Blog.findAll({
        order: [['created_time', 'DESC']],
      });
      if (Blog_data) {
        return res.json({
          data: Blog_data,
          message: "Successfully get bolgs",
          statusCode: 200,
        });
      }
      return res.status(500).send({
        statusCode: 400,
        message:
          err.message || "Some error occurred while retrieving blogs.",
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
      message: "Some error occurred while retrieving blogs.",
      statusCode: 400,
    });
  }
};

exports.findOne = async (req, res) => {
  const id = req.params.id;
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      const Blog_data = await Blog.findByPk(id);

      if (Blog_data) {
        return res.json({
          data: Blog_data,
          message: "Successfully get Blog.",
          statusCode: 200,
        });
      }
      return res.json({
        message: "Failed get Blog details.",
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

// Update a Blog by the id in the request
exports.update = async (req, res) => {
  const id = req.body.id;
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      await Blog.update(req.body, {
        where: { id: id },
      })
        .then(() => {
            res.send({
              message: "Blog was updated successfully.",
              statusCode: 200,
            });
        })
        .catch((err) => {
          res.status(500).send({
            statusCode: 400,
            message: "Error updating Blog with id=" + id,
          });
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

// Delete Blog from the database.
exports.delete = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      await Blog.destroy({
        where: { id: req.params.id },
      })
        .then((nums) => {
          res.send({ message: `${nums} Blog were deleted successfully!` });
        })
        .catch((err) => {
          res.status(500).send({
            message:
              err.message || "Some error occurred while removing Blog.",
          });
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

// Update a Blog status by the id in the request
exports.updateStatus = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      let check = await Permissions.findAll({
        where: { Blog_id: req.params.id },
      });
      const id = req.params.id;
      if (check.length) {
        res.status(500).send({
          statusCode: 400,
          message: "Deactivate Blog from user before delete",
        });
      } else {
        await Blog.update(
          { status: "Inactive" },
          {
            where: { id: id },
          }
        )
          .then((num) => {
            if (num == 1) {
              res.send({
                message: "Blog was inactivated successfully.",
                statusCode: 200,
              });
            } else {
              res.send({
                statusCode: 400,
                message: `Cannot inactivated Blog with id=${id}. Maybe Blog was not found or req.body is empty!`,
              });
            }
          })
          .catch((err) => {
            res.status(500).send({
              statusCode: 400,
              message: "Error inactivating Blog with id=" + id,
            });
          });
      }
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
