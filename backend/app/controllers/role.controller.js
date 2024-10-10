const db = require("../models");
const { verifyToken } = require("../utils/jwt.util");
const Role = db.role;
const User = db.users;
const Op = db.Sequelize.Op;

exports.create = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      let name = req.body.role_name;
      const isExist = await Role.findOne({
        where: { role_name: name.toLowerCase() },
      });
      if (isExist) {
        return res.status(400).json({
          message: "Role already exists.",
          statusCode: 400,
        });
      } else {
        // let decode = jwtUtil.verifyToken(req.headers.authorization);
        // const token = await Token.findOne({ where: { user_id: decode.id } });
        const roleData = {
          role_name: req.body.role_name.toLowerCase(),
        };
        const role = await Role.create(roleData);
        return res.json({
          data: role,
          message: "Role created successfully.",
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
    let roles = await Role.findAll({
      order: [['created_at', 'DESC']],
    });
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      if (roles) {
        return res.json({
          data: roles,
          message: "Successfully get roles",
          statusCode: 200,
        });
      }
      return res.status(500).send({
        statusCode: 400,
        message: err.message || "Some error occurred while retrieving roles.",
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
      message: "Some error occurred while retrieving roles.",
      statusCode: 400,
    });
  }
};

exports.findAllWithStatus = async (req, res) => {
  try {
    let roles = await Role.findAll({ where: { status: "Active" } });
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      if (roles) {
        return res.json({
          data: roles,
          message: "Successfully get roles",
          statusCode: 200,
        });
      }
      return res.status(500).send({
        statusCode: 400,
        message: err.message || "Some error occurred while retrieving roles.",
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
      message: "Some error occurred while retrieving roles.",
      statusCode: 400,
    });
  }
};
exports.findOne = async (req, res) => {
  const id = req.params.id;
  try {
    const role = await Role.findByPk(id);
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      if (role) {
        return res.json({
          data: role,
          message: "Successfully get role.",
          statusCode: 200,
        });
      }
      return res.json({
        message: "Failed get role details.",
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

// Update a Role by the id in the request
exports.update = async (req, res) => {
  const id = req.body.id;
  try {
    await Role.update(req.body, {
      where: { id: id },
    })
      .then((num) => {
        if (num == 1) {
          res.send({
            message: "Role was updated successfully.",
            statusCode: 200,
          });
        } else {
          res.send({
            statusCode: 400,
            message: `Cannot update user with id=${id}. Maybe user was not found or req.body is empty!`,
          });
        }
      })
      .catch((err) => {
        res.status(500).send({
          statusCode: 400,
          message: "Error updating role with id=" + id,
        });
      });
  } catch (error) {
    console.log(error);
    return res.json({
      message: "Something went wrong",
      statusCode: 400,
    });
  }
};

// Delete role from the database.
exports.delete = async (req, res) => {
  try {
    let check = await User.findAll({ where: { role_id: req.params.id } });

    if (check.length) {
      res.status(500).send({
        statusCode: 400,
        message: "Deactivate role from user before delete",
      });
    } else {
      await Role.destroy({
        where: { id: req.params.id },
      })
        .then((nums) => {
          res.send({ message: `${nums} Role were deleted successfully!` });
        })
        .catch((err) => {
          res.status(500).send({
            message: err.message || "Some error occurred while removing role.",
          });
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

// Update a Role status by the id in the request
exports.updateStatus = async (req, res) => {
  try {
    let check = await User.findAll({ where: { role_id: req.params.id } });
    const id = req.params.id;
    const status = req.headers.status;
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      if (check.length) {
        res.status(500).send({
          statusCode: 400,
          message: "Deactivate role from user before delete",
        });
      } else {
        await Role.update(
          { status: status },
          {
            where: { id: id },
          }
        )
          .then((num) => {
            if (num == 1) {
              res.send({
                message: "Role status was changed successfully.",
                statusCode: 200,
              });
            } else {
              res.send({
                statusCode: 400,
                message: `Cannot change status of role with id=${id}. Maybe role was not found or req.body is empty!`,
              });
            }
          })
          .catch((err) => {
            res.status(500).send({
              statusCode: 400,
              message: "Error while update status of role with id=" + id,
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
