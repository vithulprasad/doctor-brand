const dbConfig = require("../config/db.config.js");

const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  operatorsAliases: false,
  port: dbConfig.PORT,

  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  },
  define: {
    timestamps: false,
  },
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.pages = require("./pages.model.js")(sequelize, Sequelize);
db.users = require("./users.model.js")(sequelize, Sequelize);
db.token = require("./token.model.js")(sequelize, Sequelize);
db.role = require("./role.model.js")(sequelize, Sequelize);
db.module = require("./module.model.js")(sequelize, Sequelize);
db.permissions = require("./permissions.model.js")(sequelize, Sequelize);
db.upload = require("./upload/upload.model.js")(sequelize, Sequelize);
db.category = require("./category/category.model.js")(sequelize, Sequelize);
db.event = require("./event/event.model.js")(sequelize, Sequelize);
db.blog = require("./blog/blog.model.js")(sequelize, Sequelize);
db.templates = require("./templates.model.js")(sequelize, Sequelize);
db.contactform = require("./contactform.model.js")(sequelize, Sequelize);

module.exports = db;
