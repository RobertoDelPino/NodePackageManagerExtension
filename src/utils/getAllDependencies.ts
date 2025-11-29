import * as vscode from "vscode";

export async function getAllDependencies() {
    const jsonFiles = await vscode.workspace.findFiles('**/package.json', '**/{node_modules,.next}/**');

    let projects : ProjectPackageJson[] = [];

    for (const file of jsonFiles) {
        const info = await extractJsonInfo(file);
        projects.push(info);
    }

    return projects.flatMap(project => {
        return [
            ...Object.entries(project.dependencies).map(([name, version]) => 
                createDependency(name, version as string, "dependency")),
            ...Object.entries(project.devDependencies).map(([name, version]) => 
                createDependency(name, version as string, "devDependency"))
        ];

        function createDependency(name: string, version: string, type: string) : Dependency{
            return {
                project: project.name,
                name,
                version,
                type: type
            };
        }
    });

    async function extractJsonInfo(file: vscode.Uri) : Promise<ProjectPackageJson> {
        const document = await vscode.workspace.openTextDocument(file);
        const json : ProjectPackageJson = JSON.parse(document.getText());

        return {
            name: json.name,
            dependencies: json.dependencies || {},
            devDependencies: json.devDependencies || {}
        };
    }
}

type Dependency = {
    project: string,
    name: string,
    version: string,
    type: string,
}

type ProjectPackageJson = {
    name: string,
    dependencies: {},
    devDependencies: {}
}