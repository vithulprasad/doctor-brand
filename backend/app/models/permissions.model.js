module.exports = (sequelize, Sequelize) => {
  const Permissions = sequelize.define("permissions", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    role_id: {
      type: Sequelize.INTEGER,
    },
    module_id: {
      type: Sequelize.INTEGER,
    },
    // module_name: {
    //   type: Sequelize.STRING,
    // },
    write_permission: {
      type: Sequelize.BOOLEAN,
    },
    read_permission: {
      type: Sequelize.BOOLEAN,
    },
    created_at: {
      type: Sequelize.DATE,
    },
    updated_at: {
      type: Sequelize.DATE,
    },
  });

  return Permissions;
};
