import { Router } from "express";
import { serviceController } from "./service.container.js";
import { authenticate } from "../auth/auth.container.js";
import { authorize } from "../../middlewares/authorize.js";

const router = Router();


router.get("/", serviceController.getAll);
router.get("/:id", serviceController.getOne);


router.post(
    "/",
    authenticate,
    authorize("admin"),
    serviceController.create
);

router.patch(
    "/:id",
    authenticate,
    authorize("admin"),
    serviceController.update
);

router.delete(
    "/:id",
    authenticate,
    authorize("admin"),
    serviceController.delete
);

export default router;