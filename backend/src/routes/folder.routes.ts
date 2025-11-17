import { Elysia } from "elysia";
import { FolderController } from "../controllers/folder.controller";


export const folderRoutes = (app: Elysia) =>
    app
        .get("/api/v1/folders", () => FolderController.getAll())
        .get("/api/v1/folders/:id/children", ({ params }) =>
            FolderController.getChildren(Number(params.id))
        );