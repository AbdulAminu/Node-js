import { Router } from "express";
import { getHome,contact, About} from "../controllers/usercontroller.js";

const router = Router()
router.get("/", getHome)
router.get("/contact", contact)
router.get("/About", About)

export default router