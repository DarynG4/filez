import express from "express";
const router = express.Router();
export default router;

import { getFolders, getFolderById } from "#db/queries/folders";
import { createFile } from "#db/queries/files";

router.get("/", async (req, res) => {
  const folders = await getFolders();
  res.send(folders);
});

router.get("/:id", async (req, res) => {
  const id = +req.params.id; // get id from req.params, convert to number
  const folder = await getFolderById(id);
  if (!folder) return res.status(404).send("Folder not found.");
  res.send(folder);
});

router.post("/:id/files", async (req, res) => {
  const id = +req.params.id; // get id from req.params, convert to number
  const folder = await getFolderById(id);
  if (!folder) return res.status(404).send("Folder not found.");
  if (!req.body) return res.status(400).send("Request body is required.");
  const { name, size } = req.body; // destructure name and size from req.body
  if (!name || !size) return res.status(400).send("All fields are required.");
  const createdFile = await createFile({ name, size, folder_id: id });
  res.status(201).send(createdFile);
});
