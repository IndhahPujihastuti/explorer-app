export async function getAllFolders() {
    return fetch("http://localhost:3000/api/v1/folders").then((r) => r.json());
}


export async function getChildren(id: number) {
    return fetch(`http://localhost:3000/api/v1/folders/${id}/children`).then((r) =>
        r.json()
    );
}