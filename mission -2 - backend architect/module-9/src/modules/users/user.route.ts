import {
    Router,
    type NextFunction,
    type Request,
    type Response,
} from "express";
import { userController } from "./user.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../../types";

const router = Router();

//  /api/v1/users
//* create user

router.post("/", userController.createUser);

//* show all users

router.get(
    "/",
    auth(USER_ROLE.admin, USER_ROLE.agent),
    userController.getAllUser,
);

//* show user by id

// req.url => /prod/123
router.get(
    "/:id",
    auth(USER_ROLE.admin, USER_ROLE.agent, USER_ROLE.user),
    userController.getSingleUser,
);

//* update user

router.put(
    "/:id",
    auth(USER_ROLE.admin, USER_ROLE.user),
    userController.updateUser,
);

//* Delete User

router.delete("/:id", userController.deleteUser);

export const userRoute = router;
