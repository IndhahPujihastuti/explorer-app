import { FolderService } from "../services/folder.service";
const service = new FolderService();


export const FolderController = {
    getAll: () => service.getAll(),
    getChildren: (id: number) => service.getChildren(id),
};