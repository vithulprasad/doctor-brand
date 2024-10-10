const db = require("../models");
const User = db.users;
const Permissions = db.permissions;
const Modules = db.module;
const Op = db.Sequelize.Op;
const { verifyToken } = require("../utils/jwt.util");

exports.create = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      const permissionData = {
        role_id: req.body.role_id,
        module_id: req.body.module_id,
        read_permission: req.body.read_permission,
        write_permission: req.body.write_permission,
      };
      const permission = await Permissions.create(permissionData);
      const moduleid = await Modules.findOne({
        where: { id: permission.module_id },
      });
      return res.json({
        data: { permission, moduleid },
        message: "permission created successfully.",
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
    if (decode.role === "admin") {
      let permissions = await Permissions.findAll({
        order: [['created_at', 'DESC']],
      });
      if (permissions) {
        return res.json({
          data: permissions,
          message: "Successfully get permissions",
          statusCode: 200,
        });
      }
      return res.status(500).send({
        statusCode: 400,
        message:
          err.message || "Some error occurred while retrieving permissions.",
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
      message: "Some error occurred while retrieving permissions.",
      statusCode: 400,
    });
  }
};

exports.findAllWithRoleId = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
     
      let permissions = await Permissions.findAll({
        where: { role_id: Number(req.params.id) },
      });
      let modules = await Modules.findAll();
      if (permissions) {
        
        return res.json({
          data: permissions,
          modules:modules,
          message: "Successfully get permissions",
          statusCode: 200,
        });
      } else {
        return res.status(500).send({
          statusCode: 400,
          message:
            res.message || "Some error occurred while retrieving permissions.",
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
      message: "Some error occurred while retrieving permissions.",
      statusCode: 400,
    });
  }
};

exports.findAllWithStatus = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      let permissions = await Permissions.findAll({
        where: { status: "Active" },
      });
      if (permissions) {
        return res.json({
          data: permissions,
          message: "Successfully get permissions",
          statusCode: 200,
        });
      }
      return res.status(500).send({
        statusCode: 400,
        message:
          err.message || "Some error occurred while retrieving permissions.",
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
      message: "Some error occurred while retrieving permissions.",
      statusCode: 400,
    });
  }
};

exports.findOne = async (req, res) => {
  const id = req.params.id;
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      const permission = await Permissions.findByPk(id);

      if (permission) {
        return res.json({
          data: permission,
          message: "Successfully get permission.",
          statusCode: 200,
        });
      }
      return res.json({
        message: "Failed get permission details.",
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

exports.findOneWithRoleId = async (req, res) => {
  const id = req.params.id;
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      const permission = await Permissions.findOne({ role_id: id });

      if (permission) {
        return res.json({
          data: permission,
          message: "Successfully get permission.",
          statusCode: 200,
        });
      }
      return res.json({
        message: "Failed get permission details.",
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

// Update a permission by the id in the request
exports.update = async (req, res) => {
  const id = req.body.id;
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      await Permissions.update(req.body, {
        where: { id: id },
      })
        .then((num) => {
          if (num == 1) {
            res.send({
              message: "permission was updated successfully.",
              statusCode: 200,
            });
          } else {
            res.send({
              statusCode: 400,
              message: `Cannot update permission with id=${id}. Maybe user was not found or req.body is empty!`,
            });
          }
        })
        .catch((err) => {
          res.status(500).send({
            statusCode: 400,
            message: "Error updating permission with id=" + id,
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

// Delete permission from the database.
exports.delete = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      let check = await User.findAll({
        where: { role_id: Number(req.headers.role_id) },
      });

      const id = Number(req.headers.id);
      if (check.length) {
        res.status(500).send({
          statusCode: 400,
          message: "Deactivate permission from permission before delete",
        });
      } else {
        let updateCheck = await Permissions.findByPk(id);
        if (updateCheck) {
          await Permissions.destroy({
            where: { id: id },
          })
            .then((nums) => {
              res.send({
                message: `${nums} permission were deleted successfully!`,
              });
            })
            .catch((err) => {
              res.status(500).send({
                message:
                  err.message ||
                  "Some error occurred while removing permission.",
              });
            });
        } else {
          res.status(500).send({
            statusCode: 400,
            message: "Permission not found",
          });
        }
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

// Update a permission status by the id in the request
exports.updateStatus = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      let check = await User.findAll({
        where: { role_id: Number(req.headers.role_id) },
      });
      const id = Number(req.headers.id);
      if (check.length) {
        res.status(500).send({
          statusCode: 400,
          message: "Deactivate permission from user before delete",
        });
      } else {
        let updateCheck = await Permissions.findByPk(id);
        if (updateCheck) {
          await Permissions.update(
            { status: "Inactive" },
            {
              where: { id: id },
            }
          )
            .then((num) => {
              if (num == 1) {
                res.send({
                  message: "permission was inactivated successfully.",
                  statusCode: 200,
                });
              } else {
                res.send({
                  statusCode: 400,
                  message: `Cannot inactivated permission with id=${id}. Maybe permission was not found or req.body is empty!`,
                });
              }
            })
            .catch((err) => {
              res.status(500).send({
                statusCode: 400,
                message: "Error inactivating permission with id=" + id,
              });
            });
        } else {
          res.status(500).send({
            statusCode: 400,
            message: "Permission not found",
          });
        }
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
