import * as vscode from "vscode";

export async function getAllDependencies() {
    const jsonFiles = await vscode.workspace.findFiles('**/package.json', '**/{node_modules,.next}/**');

    let projects : any[] = []; // TODO: add type

    for (const file of jsonFiles) {
        const info = await extractJsonInfo(file);
        projects.push(info);
    }

    const allDeps = projects.flatMap(project => {
        return [
            ...Object.entries(project.deps).map(([name, version]) => 
                createDependency(name, version as string, "dependency")),
            ...Object.entries(project.devDeps).map(([name, version]) => 
                createDependency(name, version as string, "devDependency"))
        ];

        function createDependency(name: string, version: string, type: string){
            return {
                project: project.name,
                name,
                version,
                type: type
            };
        }
    });

    return allDeps;

    async function extractJsonInfo(file: vscode.Uri){
        const document = await vscode.workspace.openTextDocument(file);
        const json = JSON.parse(document.getText());

        return {
            name: json.name,
            deps: json.dependencies || {},
            devDeps: json.devDependencies || {}
        };
    }
}