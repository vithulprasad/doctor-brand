module.exports = (sequelize, Sequelize) => {
  const TemplateOne = sequelize.define("templates", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: Sequelize.STRING
    },
    header: {
      type: Sequelize.STRING,
    },
    footer: {
      type: Sequelize.STRING,
    },
    created_at: {
      type: Sequelize.DATE
    },
    updated_at: {
      type: Sequelize.DATE
    }
  });

  return TemplateOne;
};
