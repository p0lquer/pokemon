import express from "express";
import {GetIndex, GetNew, PostNew, Delete, Edit, PostEdit} from "../controllers/RegionsController.js";

const router = express.Router();

// Region routes
router.get("/", GetIndex);
router.get("/nuevo", GetNew);
router.post("/nuevo", PostNew);
router.post("/delete", Delete);
router.get("/edit/:regionId", Edit);
router.post("/edit", PostEdit);

export default router;