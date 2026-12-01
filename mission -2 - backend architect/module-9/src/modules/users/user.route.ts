import { Router } from "express";
import { userController } from "./user.controller";

const router = Router();

//  /api/v1/users
//* create user

router.post("/", userController.createUser);

//* show all users

router.get("/", userController.getAllUser);

//* show user by id

// req.url => /prod/123
router.get("/:id", userController.getSingleUser);

//* update user

router.put("/:id", userController.updateUser);

//* Delete User

router.delete("/:id", userController.deleteUser);

export const userRoute = router;
