import express from "express";
import path from "path";
import { MongoClient, ObjectId } from "mongodb";
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const publicPath = path.resolve("public");
app.use(express.urlencoded({ extended: false }));

const dbName = process.env.DB_NAME;
const url = process.env.MONGO_URL;

const collectionName = "todo";

const client = new MongoClient(url);

const connection = async () => {
  const connect = await client.connect();
  return await connect.db(dbName);
};
app.use(express.static(publicPath));
app.set("view engine", "ejs");
app.get("/", async (req, res) => {
  const db = await connection();
  const collection = db.collection(collectionName);
  const result = await collection.find().toArray();
  // console.log(result);
  res.render("list", { result });
});

app.get("/add", (req, res) => {
  res.render("add");
});

app.get("/update", (req, res) => {
  res.render("update");
});

app.post("/add", async (req, res) => {
  const db = await connection();
  const collection = db.collection(collectionName);
  const result = collection.insertOne(req.body);
  if (result) {
    res.redirect("/");
  } else {
    res.redirect("/add");
  }
});

app.post("/update", (req, res) => {
  res.redirect("/");
});

app.get("/delete/:id", async (req, res) => {
  const id = req.params.id;
  const db = await connection();
  const collection = db.collection(collectionName);
  const result = await collection.deleteOne({ _id: new ObjectId(id) });
  if (result) {
    res.redirect("/");
  } else {
    res.send({
      message: "Task not deleted",
      success: false,
    });
  }
});

app.get("/update/:id", async (req, res) => {
  const id = req.params.id;
  const db = await connection();
  const collection = db.collection(collectionName);
  const result = await collection.findOne({ _id: new ObjectId(id) });
  if (result) {
    res.render("update", { result });
  } else {
    res.send("error");
  }
});

app.post("/update/:id", async (req, res) => {
  const id = req.params.id;
  const db = await connection();
  const collection = db.collection(collectionName);
  const filter = { _id: new ObjectId(id) };
  const updatedData = {
    $set: { title: req.body.title, description: req.body.description },
  };
  const result = await collection.updateOne(filter, updatedData);
  if (result) {
    res.redirect("/");
  } else {
    res.send("error");
  }
});

app.post("/multi-delete", async (req, res) => {
  const id = req.params.id;
  const db = await connection();
  const collection = db.collection(collectionName);
  let selectedTask = undefined;
  if (Array.isArray(req.body.selection)) {
    selectedTask = req.body.selection.map((id) => new ObjectId(id));
  } else {
    selectedTask = [new ObjectId(req.body.selection)];
  }
  const result = await collection.deleteMany({ _id: { $in: selectedTask } });

  if (result) {
    res.redirect("/");
  } else {
    res.send("error");
  }
});

app.listen(process.env.PORT, () => {
  console.log("Server is running on port http://localhost:3200");
});
