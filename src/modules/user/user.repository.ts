import { db } from "../../db";
import { usersTable } from "../../db/schema/users";


export const findAll = ()=>{
    return db.select().from(usersTable)
}