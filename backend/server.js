const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let issues = [];
let id = 1;

app.get("/issues", (req, res) => {
  res.json(issues);
});

app.post("/issues", (req, res) => {
  const issue = {
    id: id++,
    room: req.body.room,
    type: req.body.type,
    description: req.body.description,
    status: "Pending"
  };
  issues.push(issue);
  res.json(issue);
});

app.put("/issues/:id", (req, res) => {
  const issue = issues.find(i => i.id == req.params.id);
  if (issue) issue.status = req.body.status;
  res.json(issue);
});

app.delete("/issues/:id", (req, res) => {
  issues = issues.filter(i => i.id != req.params.id);
  res.json({ success: true });
});

app.listen(5000);
