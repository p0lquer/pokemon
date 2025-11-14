import express from "express";
import {GetIndex, GetNew, PostNew, Delete, Edit, PostEdit} from "../controllers/PokemonsController.js";

const router = express.Router();

// Debug middleware
router.use((req, res, next) => {
    console.log('Pokemon Router - Path:', req.path, 'Method:', req.method);
    next();
});

// Pokemon routes
router.get("/", GetIndex);
router.get("/nuevo", GetNew);
router.post("/nuevo", PostNew);
// router.get("/:pokemonId", GetDetails);
router.post("/delete", Delete);
router.get("/edit/:pokemonId", Edit);
router.post("/edit", PostEdit);

export default router;