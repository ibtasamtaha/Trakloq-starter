import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users",{
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }),
    age : integer("age"),
    email : varchar("email",{ length: 255 }).notNull(),
    
})