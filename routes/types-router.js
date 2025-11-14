import express from "express";
import {GetIndex, GetNew, PostNew, Delete, Edit, PostEdit} from "../controllers/TypesController.js";

const router = express.Router();

// Type routes
router.get("/", GetIndex);
router.get("/nuevo", GetNew);
router.post("/nuevo", PostNew);
router.post("/delete", Delete);
router.get("/edit/:typeId", Edit);
router.post("/edit", PostEdit);

export default router;
