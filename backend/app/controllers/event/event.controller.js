const db = require("../../models");
const Event = db.event;
const Op = db.Sequelize.Op;
const { verifyToken } = require("../../utils/jwt.util");

exports.create = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      let name = req.body.event_name;
      const isExist = await Event.findOne({
        where: { event_name: name.toLowerCase() },
      });
      if (isExist) {
        return res.status(400).json({
          message: "Event already exists.",
          statusCode: 400,
        });
      } else {
        const EventData = {
          event_name: req.body.event_name,
          featured_image: req.body.featured_image,
          description: req.body.description,
          start_date: req.body.start_date,
          end_date: req.body.end_date,
        };
        const Event_data = await Event.create(EventData);
        return res.json({
          data: Event_data,
          message: "Event created successfully.",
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
      let Event_data = await Event.findAll({
        order: [['created_at', 'DESC']],
      });
      if (Event_data) {
        return res.json({
          data: Event_data,
          message: "Successfully get events",
          statusCode: 200,
        });
      }
      return res.status(500).send({
        statusCode: 400,
        message:
          err.message || "Some error occurred while retrieving events.",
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
      const Event_data = await Event.findByPk(id);

      if (Event_data) {
        return res.json({
          data: Event_data,
          message: "Successfully get Event.",
          statusCode: 200,
        });
      }
      return res.json({
        message: "Failed get Event details.",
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

// Update a Event by the id in the request
exports.update = async (req, res) => {
  const id = req.body.id;
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      await Event.update(req.body, {
        where: { id: id },
      })
        .then(() => {
         
            res.send({
              message: "Event was updated successfully.",
              statusCode: 200,
            });
        
        })
        .catch((err) => {
          res.status(500).send({
            statusCode: 400,
            message: "Error updating Event with id=" + id,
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

// Delete Event from the database.
exports.delete = async (req, res) => {
  try {
    let decode = verifyToken(req.headers.authorization);
    if (decode.role === "admin") {
      await Event.destroy({
        where: { id: req.params.id },
      })
        .then((nums) => {
          res.send({ message: `${nums} Event were deleted successfully!` });
        })
        .catch((err) => {
          res.status(500).send({
            message:
              err.message || "Some error occurred while removing Event.",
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
