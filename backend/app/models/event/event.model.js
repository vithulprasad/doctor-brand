module.exports = (sequelize, Sequelize) => {
  const Events = sequelize.define("Events", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    event_name: {
      type: Sequelize.STRING,
    },
    featured_image: {
      type: Sequelize.JSON,
    },
    description: {
      type: Sequelize.TEXT,
    },
    start_date: {
      type: Sequelize.DATE,
    },
    end_date: {
      type: Sequelize.DATE,
    },
    created_at: {
      type: Sequelize.DATE,
    },
    updated_at: {
      type: Sequelize.DATE,
    },
  });

  return Events;
};
