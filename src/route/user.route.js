import { Router } from "express";
import {
  createEmployees,
  getEmployees,
  deleteEmployee,
  employeeGetByID,
  updateEmployee,
} from "../controller/user.controller.js";
const router = Router();

router.route("/createEmployees").post(createEmployees);

router.route("/getAllEmployees").post(getEmployees);
router.route("/getByIdEmployees/:id").get(employeeGetByID);
// router.route("/deleteEmployee/:id").delete(deleteEmployee);
router.route("/:id").delete(deleteEmployee);
router.route("updateEmployee/:id").patch(updateEmployee)

export default router;
