import { Elysia } from "elysia";
import { folderRoutes } from "../routes/folder.routes";


const app = new Elysia();
folderRoutes(app);


app.get("/", () => "Backend Running");
app.listen(3000);
console.log("Backend running on http://localhost:3000");