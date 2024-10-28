const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
// parse requests of content-type - application/json
app.use(express.urlencoded({ extended: true,limit: '50mb',parameterLimit:50000 }));
app.use(express.json({limit: '50mb'}));
app.use(express.static(__dirname + '/public'));
app.use('/uploads', express.static('uploads'));
app.use('/template_uploads', express.static('template_uploads'));
// app.use(express.limit(100000000));
// var corsOptions = {
//   origin: "http://localhost:3000"
// };

// var corsOptions = {
//   origin: function(origin, callback){
//     callback(null, true);
//   },
// };

// corsOptions.credentials = true;
// app.use(cors(corsOptions));
app.use(cors({
  origin: 'http://localhost:3000', credentials: true
}));
app.options('*', cors());
app.use(function(req, res, next) {
   res.header("Access-Control-Allow-Origin", "http://localhost:3000");
   res.header('Access-Control-Allow-Methods', 'DELETE, PUT, GET, POST');
   res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
   res.header("Access-Control-Allow-Credentials", "true");
   next();
});

// app.all('*', function(req, res, next) {
//   res.header("Access-Control-Allow-Origin", "*");
//   res.header("Access-Control-Allow-Headers", "X-Requested-With");
//   res.header('Access-Control-Allow-Headers', 'Content-Type');
//   next();
// });
// app.use(function(req, res, next) {
//   res.header("Access-Control-Allow-Origin", "*");
//   res.header('Access-Control-Allow-Methods', 'DELETE, PUT, GET, POST');
//   res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
//   next();
// });

// parse requests of content-type - application/x-www-form-urlencoded


const db = require("./app/models");

db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

 
// simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to bezkoder application." });
});

require("./app/routes/pages.routes")(app);
require("./app/routes/users.routes")(app);
require("./app/routes/role.routes")(app);
require("./app/routes/module.routes")(app);
require("./app/routes/permissions.routes")(app);
require("./app/routes/upload/upload.routes")(app);
require("./app/routes/category/category.routes")(app);
require("./app/routes/event/event.routes")(app);
require("./app/routes/blog/blog.routes")(app);
require("./app/routes/contactform.routes")(app);
require("./app/routes/form.routes")(app);

// set port, listen for requests
const PORT = process.env.PORT || 8088;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
