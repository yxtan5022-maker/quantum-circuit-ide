import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

export function activate(context: vscode.ExtensionContext) {
    let panel: vscode.WebviewPanel | undefined;

    let disposable = vscode.commands.registerCommand('quantum-circuit.openEditor', () => {
        if (panel) {
            panel.reveal(vscode.ViewColumn.One);
            return;
        }

        panel = vscode.window.createWebviewPanel(
            'quantumCircuit',
            'Quantum Circuit Editor',
            vscode.ViewColumn.One,
            {
                enableScripts: true,
                retainContextWhenHidden: true,
                localResourceRoots: [
                    vscode.Uri.file(path.join(context.extensionPath, 'webview'))
                ]
            }
        );

        const htmlPath = path.join(context.extensionPath, 'webview', 'index.html');
        let html = fs.readFileSync(htmlPath, 'utf8');

        const webviewUri = panel.webview.asWebviewUri(
            vscode.Uri.file(path.join(context.extensionPath, 'webview'))
        );
        html = html.replace(/\$\{webviewUri\}/g, webviewUri.toString());

        panel.webview.html = html;

        panel.webview.onDidReceiveMessage(
            message => {
                switch (message.command) {
                    case 'insertCode':
                        const activeEditor = vscode.window.activeTextEditor;
                        if (activeEditor) {
                            activeEditor.edit(editBuilder => {
                                editBuilder.insert(activeEditor.selection.active, message.code);
                            });
                            vscode.window.showInformationMessage('Quantum circuit code inserted!');
                        } else {
                            vscode.window.showWarningMessage('No active editor found. Open a Python file first.');
                        }
                        return;

                    case 'runCode':
                        const terminal = vscode.window.createTerminal('Quantum Circuit');
                        terminal.sendText(message.code);
                        terminal.show();
                        return;

                    case 'saveCircuit':
                        if (message.data) {
                            vscode.window.showSaveDialog({
                                defaultUri: vscode.Uri.file('circuit.json'),
                                filters: { 'JSON': ['json'] }
                            }).then(uri => {
                                if (uri) {
                                    fs.writeFileSync(uri.fsPath, JSON.stringify(message.data, null, 2));
                                    vscode.window.showInformationMessage('Circuit saved!');
                                }
                            });
                        }
                        return;
                }
            },
            undefined,
            context.subscriptions
        );

        panel.onDidDispose(() => {
            panel = undefined;
        }, null, context.subscriptions);
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}
