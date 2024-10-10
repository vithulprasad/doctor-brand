const db = require("../models");
const User = db.users;
const Module = db.module;
const Permissions = db.permissions;
const Op = db.Sequelize.Op;
const { verifyToken } = require("../utils/jwt.util");

exports.create = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
    let name = req.body.module_name;
    const isExist = await Module.findOne({
      where: { module_name: name.toLowerCase() },
    });
    if (isExist) {
      return res.status(400).json({
        message: "Module already exists.",
        statusCode: 400,
      });
    } else {
      const moduleData = {
        module_name: req.body.module_name.toLowerCase(),
      };
      const module = await Module.create(moduleData);
      return res.json({
        data: module,
        message: "Module created successfully.",
        statusCode: 200,
      });
    }
  }else{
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
    let modules = await Module.findAll({
      order: [['created_at', 'DESC']],
    });
    if (modules) {
      return res.json({
        data: modules,
        message: "Successfully get modules",
        statusCode: 200,
      });
    }
    return res.status(500).send({
      statusCode: 400,
      message: err.message || "Some error occurred while retrieving modules.",
    });
  }else{
    return res.json({
      message: "Unauthorized",
      statusCode: 400,
    });
  }
  } catch (error) {
    console.log(error);
    return res.json({
      message: "Some error occurred while retrieving modules.",
      statusCode: 400,
    });
  }
};

exports.findAllWithStatus = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
    let modules = await Module.findAll({ where: { status: "Active" } });
    if (modules) {
      return res.json({
        data: modules,
        message: "Successfully get modules",
        statusCode: 200,
      });
    }
    return res.status(500).send({
      statusCode: 400,
      message: err.message || "Some error occurred while retrieving modules.",
    });
  }else{
    return res.json({
      message: "Unauthorized",
      statusCode: 400,
    });
  }
  } catch (error) {
    console.log(error);
    return res.json({
      message: "Some error occurred while retrieving modules.",
      statusCode: 400,
    });
  }
};

exports.findOne = async (req, res) => {
  const id = req.params.id;
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
    const module = await Module.findByPk(id);

    if (module) {
      return res.json({
        data: module,
        message: "Successfully get module.",
        statusCode: 200,
      });
    }
    return res.json({
      message: "Failed get module details.",
      statusCode: 400,
    });
  }else{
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

// Update a module by the id in the request
exports.update = async (req, res) => {
  const id = req.body.id;
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
    await Module.update(req.body, {
      where: { id: id },
    })
      .then((num) => {
        if (num == 1) {
          res.send({
            message: "Module was updated successfully.",
            statusCode: 200,
          });
        } else {
          res.send({
            statusCode: 400,
            message: `Cannot update module with id=${id}. Maybe user was not found or req.body is empty!`,
          });
        }
      })
      .catch((err) => {
        res.status(500).send({
          statusCode: 400,
          message: "Error updating module with id=" + id,
        });
      });
    }else{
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

// Delete module from the database.
exports.delete = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
    let check = await User.findAll({ where: { module_id: req.params.id } });
    if (check.length) {
      res.status(500).send({
        statusCode: 400,
        message: "Deactivate module from module before delete",
      });
    } else {
      await Module.destroy({
        where: { id: req.params.id },
      })
        .then((nums) => {
          res.send({ message: `${nums} Module were deleted successfully!` });
        })
        .catch((err) => {
          res.status(500).send({
            message:
              err.message || "Some error occurred while removing module.",
          });
        });
    }
  } else{
    return res.json({
      message: "Unauthorized",
      statusCode: 400,
    });
  }
}
  catch (error) {
    console.log(error);
    return res.json({
      message: "Something went wrong",
      statusCode: 400,
    });
  }
};

// Update a module status by the id in the request
exports.updateStatus = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
    let check = await Permissions.findAll({
      where: { module_id: req.params.id },
    });
    const id = req.params.id;
    if (check.length) {
      res.status(500).send({
        statusCode: 400,
        message: "Deactivate module from user before delete",
      });
    } else {
      await Module.update(
        { status: "Inactive" },
        {
          where: { id: id },
        }
      )
        .then((num) => {
          if (num == 1) {
            res.send({
              message: "Module was inactivated successfully.",
              statusCode: 200,
            });
          } else {
            res.send({
              statusCode: 400,
              message: `Cannot inactivated module with id=${id}. Maybe module was not found or req.body is empty!`,
            });
          }
        })
        .catch((err) => {
          res.status(500).send({
            statusCode: 400,
            message: "Error inactivating module with id=" + id,
          });
        });
    }
  }else{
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


