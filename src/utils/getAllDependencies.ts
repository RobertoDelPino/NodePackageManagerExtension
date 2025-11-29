import * as vscode from "vscode";

export async function getAllDependencies() {
    const jsonFiles = await vscode.workspace.findFiles('**/package.json', '**/{node_modules,.next}/**');

    let projects : ProjectPackageJson[] = [];

    for (const file of jsonFiles) {
        const info = await extractJsonInfo(file);
        projects.push(info);
    }

    const dependencies = projects.flatMap(project => {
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

    return groupDependencies(dependencies);

    async function extractJsonInfo(file: vscode.Uri) : Promise<ProjectPackageJson> {
        const document = await vscode.workspace.openTextDocument(file);
        const json : ProjectPackageJson = JSON.parse(document.getText());

        return {
            name: json.name,
            dependencies: json.dependencies || {},
            devDependencies: json.devDependencies || {}
        };
    }

    function groupDependencies(dependencies: Dependency[]){
        const projects = Array.from(new Set(dependencies.map(dep => dep.project)));

        const packageMap: Record<string, PackageInfo> = {};

        dependencies.forEach(dep => {
            if (!packageMap[dep.name]) {
            packageMap[dep.name] = {
                name: dep.name,
                projectsInstalled: [],
                projectsNotInstalled: []
            };
            }
            packageMap[dep.name].projectsInstalled.push({ project: dep.project, version: dep.version });
        });

        // Calcular proyectos donde no está instalado
        Object.values(packageMap).forEach(pkg => {
            pkg.projectsNotInstalled = projects.filter(p => !pkg.projectsInstalled.some(pi => pi.project === p));
        });

        return Object.values(packageMap);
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

type PackageInfo = {
  name: string;
  projectsInstalled: { project: string; version: string }[];
  projectsNotInstalled: string[];
};