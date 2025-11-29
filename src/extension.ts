import * as vscode from 'vscode';
import { getAllDependencies } from "./utils/getAllDependencies";

export function activate(context: vscode.ExtensionContext) {
	const disposable = vscode.commands.registerCommand('NodePackageManager.helloWorld', async () => {
		const dependencies = await getAllDependencies();

		vscode.window.showInformationMessage(`Hay ${JSON.stringify(dependencies)} dependencias en total`);
	});

	context.subscriptions.push(disposable);
}

export function deactivate() {}
