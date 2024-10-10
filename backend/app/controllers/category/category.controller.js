const db = require("../../models");
const Category = db.category;
const Op = db.Sequelize.Op;
const { verifyToken } = require("../../utils/jwt.util");

exports.create = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      let name = req.body.category_name;
      const isExist = await Category.findOne({
        where: { category_name: name.toLowerCase() },
      });
      if (isExist) {
        return res.status(400).json({
          message: "Category already exists.",
          statusCode: 400,
        });
      } else {
        const CategoryData = {
          category_name: req.body.category_name.toLowerCase(),
        };
        const category_data = await Category.create(CategoryData);
        return res.json({
          data: category_data,
          message: "Category created successfully.",
          statusCode: 200,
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

exports.findAll = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      let category_data = await Category.findAll({
        order: [['created_at', 'DESC']],
      });
      if (category_data) {
        return res.json({
          data: category_data,
          message: "Successfully get categories",
          statusCode: 200,
        });
      }
      return res.status(500).send({
        statusCode: 400,
        message:
          err.message || "Some error occurred while retrieving categories.",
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
      message: "Some error occurred while retrieving categories.",
      statusCode: 400,
    });
  }
};

exports.findOne = async (req, res) => {
  const id = req.params.id;
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      const category_data = await Category.findByPk(id);

      if (category_data) {
        return res.json({
          data: category_data,
          message: "Successfully get Category.",
          statusCode: 200,
        });
      }
      return res.json({
        message: "Failed get Category details.",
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

// Update a Category by the id in the request
exports.update = async (req, res) => {
  const id = req.body.id;
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      await Category.update(req.body, {
        where: { id: id },
      })
        .then(() => {
         
            res.send({
              message: "Category was updated successfully.",
              statusCode: 200,
            });
        
        })
        .catch((err) => {
          res.status(500).send({
            statusCode: 400,
            message: "Error updating Category with id=" + id,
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

// Delete Category from the database.
exports.delete = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      await Category.destroy({
        where: { id: req.params.id },
      })
        .then((nums) => {
          res.send({ message: `${nums} Category were deleted successfully!` });
        })
        .catch((err) => {
          res.status(500).send({
            message:
              err.message || "Some error occurred while removing Category.",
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

// Update a Category status by the id in the request
exports.updateStatus = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      let check = await Permissions.findAll({
        where: { Category_id: req.params.id },
      });
      const id = req.params.id;
      if (check.length) {
        res.status(500).send({
          statusCode: 400,
          message: "Deactivate Category from user before delete",
        });
      } else {
        await Category.update(
          { status: "Inactive" },
          {
            where: { id: id },
          }
        )
          .then((num) => {
            if (num == 1) {
              res.send({
                message: "Category was inactivated successfully.",
                statusCode: 200,
              });
            } else {
              res.send({
                statusCode: 400,
                message: `Cannot inactivated Category with id=${id}. Maybe Category was not found or req.body is empty!`,
              });
            }
          })
          .catch((err) => {
            res.status(500).send({
              statusCode: 400,
              message: "Error inactivating Category with id=" + id,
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
