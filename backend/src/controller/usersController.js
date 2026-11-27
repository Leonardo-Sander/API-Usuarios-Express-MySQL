import { Get as getUsers } from "../model/usersModel.js";

export default function Get(req, res){
    return getUsers(req, res);
}

