require("dotenv").config();
const express = require("express");

const app = express();

app.use(express.json());
app.use("/api/auth",require("./routes/auth.routes"));
app.use("/api/customers",require("./routes/customer.routes"));
app.use("/api/deals",require("./routes/deal.routes"));
app.use("/api/tasks",require("./routes/task.routes"));
app.use("/api/users",require("./routes/user.routes"));
app.use("/api/dashboard",require("./routes/dashboard.routes"));

app.get("/", (req, res) => {
  res.send("SmartCRM API Running...");
});

module.exports = app;