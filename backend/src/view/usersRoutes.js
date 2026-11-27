import {Router} from "express";
import Get from "../controller/usersController.js";

const endPoint = "/users"

const router = Router();

router.get(endPoint, (req, res) => { Get(req, res)});

export default router;
