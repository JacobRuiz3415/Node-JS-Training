import express from "express";
import { writeFile } from "node:fs/promises";
import skiTerms from "./ski-terms.json" with { type: "json" };

const app = express();

app.use("/", express.static("./client"));
app.use(express.json());

app.get("/dictionary", (req, res) => {
  res.json(skiTerms);
});

app.post("/dictionary", async (req, res, next) => {
  const updatedTerms = [...skiTerms, req.body];

  try {
    await save(updatedTerms);
    skiTerms.push(req.body);
    res.json({
      status: "success",
      term: req.body
    });
  } catch (err) {
    next(err);
  }
});

app.delete("/dictionary/:term", async (req, res, next) => {
  const updatedTerms = skiTerms.filter(({ term }) => term !== req.params.term);

  try {
    await save(updatedTerms);
    skiTerms.splice(0, skiTerms.length, ...updatedTerms);
    res.json({
      status: "success",
      removed: req.params.term,
      newLength: skiTerms.length
    });
  } catch (err) {
    next(err);
  }
});


const save = (terms) =>
  writeFile("./ski-terms.json", JSON.stringify(terms, null, 2));

app.listen(3000, () =>
  console.log("ski dictionary running at 3000")
);
