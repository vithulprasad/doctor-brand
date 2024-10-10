const db = require("../models");
const Pages = db.pages;
const Templates = db.templates;
const Op = db.Sequelize.Op;
const { verifyToken } = require("../utils/jwt.util");

// Create and Save a new Tutorial
exports.create = (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode) {
      // Validate request
      if (!req.body.name) {
        res.status(400).send({
          message: "Page name can not be empty!",
        });
        return;
      }

      // Create a page
      const page = {
        name: req.body.name,
        meta_title: req.body.meta_title,
        meta_description: req.body.meta_description,
        meta_keywords: req.body.meta_keywords,
        slug: req.body.slug ? req.body.slug.toLowerCase().replace(" ", '').replace("'", '') : req.body.name.toLowerCase().replace(" ", '').replace("'", ''),
        data: req.body.data ? req.body.data : '',
        status: req.body.status ? req.body.status : 1,
      };

      // Save Page in the database
      Pages.create(page)
        .then((data) => {
          var response = { data: data, statusCode: 200, message: "Page added succesfully." };
          res.send(response);
          // res.send(data);
        })
        .catch((err) => {
          res.status(500).send({
            statusCode: 400,
            message:
              err.message || "Some error occurred while creating the Page.",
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

// Retrieve all Pages from the database.
exports.findAll = (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode) {
      Pages.findAll({
        order: [['created_at', 'DESC']],
      })
        .then((data) => {
          res.send({ data, statusCode: 200, message: "Page created successfully" });
        })
        .catch((err) => {
          res.status(400).send({
            data: [],
            statusCode: 400,
            message: err.message || "Some error occurred while retrieving pages.",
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
  // const title = req.query.title;
  // var condition = title ? { title: { [Op.like]: `%${title}%` } } : null;


};

// Find a single Page with an id
exports.findOne = (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode) {
      const id = req.params.id;

      Templates.hasMany(Pages, { foreignKey: 'template_id' });
      Pages.belongsTo(Templates, { foreignKey: 'template_id' });

      Pages.findByPk(id, {include:[Templates]})
        .then((data) => {
          if (data) {
            res.send({ data, statusCode: 200 });
          } else {
            res.status(404).send({
              statusCode: 404,
              message: `Cannot find Page with id=${id}.`,
            });
          }
        })
        .catch((err) => {
          res.status(500).send({
            statusCode: 500,
            message: "Error retrieving Page with id=" + id,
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

exports.findOneWithPageName = (req, res) => {
  try {
    // let decode = verifyToken(req.headers.authorization);
    // if (decode) {
    const id = req.params.id;
    if (id == 'home') {
      var condition = {
        where: { is_home: 1 },
        include: [Templates]
      }
    } else {
      var condition = {
        where: { slug: id },
        include: [Templates]
      }
    }

    Templates.hasMany(Pages, { foreignKey: 'template_id' });
    Pages.belongsTo(Templates, { foreignKey: 'template_id' });

    Pages.findOne(condition)
      .then((data) => {
        if (data) {
          res.send({ data: data.data, alldetail: data, statusCode: 200 });
        } else {
          res.status(200).send({
            data: {},
            statusCode: 404,
            message: `Cannot find Page.`,
          });
        }
      })
      .catch((err) => {
        res.status(500).send({
          statusCode: 500,
          message: "Error retrieving Page",
        });
      });
    // }else{
    //   return res.json({
    //     message: "Unauthorized",
    //     statusCode: 400,
    //   });
    // }
  } catch (error) {
    console.log(error);
    return res.json({
      message: "Something went wrong",
      statusCode: 400,
    });
  }

};

// Update a Page by the id in the request
exports.update = (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode) {
      const id = req.body.id;

      if (req.body.is_home !== undefined && req.body.is_home == 1) {
        Pages.update({ 'is_home': 0 }, {
          where: { is_home: 1 },
        });
      }

      Pages.update(req.body, {
        where: { id: id },
      })
        .then((num) => {
          if (num == 1) {
            res.send({
              statusCode: 200,
              message: "Page was updated successfully.",
            });
          } else {
            res.send({
              statusCode: 400,
              message: `Cannot update Page with id=${id}. Maybe Page was not found or req.body is empty!`,
            });
          }
        })
        .catch((err) => {
          res.status(500).send({
            statusCode: 500,
            message: "Error updating Tutorial with id=" + id,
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

// // Delete a Tutorial with the specified id in the request
// exports.delete = (req, res) => {
//   const id = req.params.id;

//   Tutorial.destroy({
//     where: { id: id }
//   })
//     .then(num => {
//       if (num == 1) {
//         res.send({
//           message: "Tutorial was deleted successfully!"
//         });
//       } else {
//         res.send({
//           message: `Cannot delete Tutorial with id=${id}. Maybe Tutorial was not found!`
//         });
//       }
//     })
//     .catch(err => {
//       res.status(500).send({
//         message: "Could not delete Tutorial with id=" + id
//       });
//     });
// };

// // Delete all Tutorials from the database.
// exports.deleteAll = (req, res) => {
//   Tutorial.destroy({
//     where: {},
//     truncate: false
//   })
//     .then(nums => {
//       res.send({ message: `${nums} Tutorials were deleted successfully!` });
//     })
//     .catch(err => {
//       res.status(500).send({
//         message:
//           err.message || "Some error occurred while removing all tutorials."
//       });
//     });
// };

// // find all published Tutorial
// exports.findAllPublished = (req, res) => {
//   Tutorial.findAll({ where: { published: true } })
//     .then(data => {
//       res.send(data);
//     })
//     .catch(err => {
//       res.status(500).send({
//         message:
//           err.message || "Some error occurred while retrieving tutorials."
//       });
//     });
// };
