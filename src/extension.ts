import * as vscode from 'vscode';
import { getAllDependencies } from "./utils/getAllDependencies";

export function activate(context: vscode.ExtensionContext) {
	const disposable = vscode.commands.registerCommand('NodePackageManager.helloWorld', async () => {
		const dependencies = await getAllDependencies();

		const panel = vscode.window.createWebviewPanel(
			'packageManager',
			'Gestor de Paquetes',
			vscode.ViewColumn.One,
			{
				enableScripts: true,
				localResourceRoots: [vscode.Uri.joinPath(context.extensionUri, 'src', 'webview')]
			}
		);

		const bundleUri = panel.webview.asWebviewUri(
			vscode.Uri.joinPath(context.extensionUri, 'src', 'webview', 'dist', 'bundle.js')
		);

		panel.webview.html = `
			<!DOCTYPE html>
			<html lang="en">
				<head>
					<meta charset="UTF-8">
					<title>Gestor de Paquetes</title>
				</head>
				<body>
					<div id="root"></div>
					<script src="${bundleUri}"></script>
				</body>
			</html>
		`;

		vscode.window.showInformationMessage(panel.webview.html);

		panel.webview.postMessage({
			type: 'dependencies',
			payload: dependencies
		});
	});

	context.subscriptions.push(disposable);
}

export function deactivate() {}
