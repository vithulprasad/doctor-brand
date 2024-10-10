const db = require("../models");
const Contactform = db.contactform;
const Op = db.Sequelize.Op;
// const { verifyToken } = require("../utils/jwt.util");

// add contactform
exports.create = (req, res) => {
  try {
    // let decode = verifyToken(req.headers.authorization);
    // if (decode) {
      // Validate request
      if (!req.body.email) {
        res.status(400).send({
          message: "Email can not be empty!",
        });
        return;
      }

      // Create a page
      const form = {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        message: req.body.message
      };

      // Save Page in the database
      Contactform.create(req.body)
        .then((data) => {
          var response = { data: data, statusCode: 200, message: "Form submitted succesfully." };
          res.send(response);
          // res.send(data);
        })
        .catch((err) => {
          res.status(500).send({
            statusCode: 400,
            message:
              err.message || "Some error occurred while submitting the form.",
          });
        });
    // } else {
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
