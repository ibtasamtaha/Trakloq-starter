import { db } from "./db";

const main = async () => {
    try {
        const result = await db.execute<{ now: Date }>("SELECT NOW()")
        console.log("DataBase Connected Successfully")
        console.log(result.rows)
    }
    catch (error) {
        console.error("Error connecting to the database:", error);
        process.exit(1);
    } finally {
        await db.$client.end();
    }
}
main()