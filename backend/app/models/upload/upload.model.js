module.exports = (sequelize, Sequelize) => {
    const uploads = sequelize.define("uploads", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      file: {
        type: Sequelize.JSON
        
      },
      filename: {
        type: Sequelize.STRING
      },
      altname: {
        type: Sequelize.STRING
      },
      author: {
        type: Sequelize.STRING
      },
      created_at: {
        type: Sequelize.DATE
      },
      updated_at: {
        type: Sequelize.DATE
      }
    });
  
    return uploads;
  };
  