import { FolderRepository } from "../repositories/folder.repository";


export class FolderService {
    private repo = new FolderRepository();


    getAll() {
        return this.repo.getAll();
    }


    getChildren(id: number) {
        return this.repo.getChildren(id);
    }
}