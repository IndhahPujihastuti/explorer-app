export class FolderRepository {
    async getAll() {
        const { rows } = await db.query(
            "SELECT id, name, parent_id FROM folders ORDER BY id"
        );
        return rows;
    }


    async getChildren(id: number) {
        const { rows } = await db.query(
            "SELECT id, name, parent_id FROM folders WHERE parent_id = $1 ORDER BY name",
            [id]
        );
        return rows;
    }
}