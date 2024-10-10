module.exports = {
  HOST: "localhost",
  USER: "root",
  PASSWORD: "",
  DB: "cms_editor",
  PORT: 3307,
  dialect: "mysql",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};
