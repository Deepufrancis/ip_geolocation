import { Router } from "express";
import geoRoute from "./geoRoute";

const router = Router();

router.use("/geo", geoRoute);

export default router;
