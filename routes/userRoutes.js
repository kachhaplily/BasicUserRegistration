import express from "express";
import { userRegister } from "../controllers/userController.js";

const routes = express.Router();

routes.post("/register", userRegister);

export default routes;
