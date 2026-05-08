const express = require("express");
const path = require("path");

const port = 3000;

const gridPath = path.resolve("src/task-grid-css");

const app = express();

app.set("port", port);

app.use(express.static(gridPath));

app.get("/", (req, res) => {
  res.sendFile(path.join(gridPath, "index.html"));
});

app.listen(port, () => {
  console.log("App is running");
});
