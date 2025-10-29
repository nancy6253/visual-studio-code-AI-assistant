"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
const vscode = require("vscode");
const fetch = require("node-fetch");
function activate(context) {
    console.log("✅ Extension Activated");
    // ❌ COMMENTED: Panel command (not used anymore)
    /*
    context.subscriptions.push(
      vscode.commands.registerCommand('nancyAssistant.openChat', () => {
        const panel = vscode.window.createWebviewPanel(
          'ollamaChat',
          'Ollama Chat',
          vscode.ViewColumn.One,
          { enableScripts: true }
        );
  
        panel.webview.html = getWebviewContent();
  
        panel.webview.onDidReceiveMessage(async (message) => {
          try {
            const response = await fetch('http://localhost:11434/api/generate', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                model: 'llama3',
                prompt: message.prompt,
                stream: false
              })
            });
            const data = await response.json();
            panel.webview.postMessage({ reply: data.response });
          } catch (err: any) {
            panel.webview.postMessage({ reply: '⚠️ Error: ' + err.message });
          }
        });
      })
    );
    */
    // ✅ ACTIVE: Sidebar view provider (compact chatbot)
    context.subscriptions.push(vscode.window.registerWebviewViewProvider("ollamaLauncher", {
        resolveWebviewView: (view) => {
            view.webview.options = { enableScripts: true };
            view.webview.html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <style>
    body {
      font-family: sans-serif;
      margin: 0;
      padding: 0;
      background-color: transparent;
      color: #ccc;
    }

   #chat-container {
  height: 60vh; /* 60% of the VS Code window height */
  min-height: 300px;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  background-color: transparent;
}


    #header {
      padding: 10px 12px;
      font-weight: bold;
      color: #fff;
      background-color: #1e1e1e;
      border-bottom: 1px solid #333;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    #header span {
      font-size: 14px;
    }

    #close-btn {
      background: transparent;
      border: none;
      color: #888;
      font-size: 14px;
      cursor: pointer;
    }
#chatbox {
  flex: 1;
  padding: 12px;
  overflow-y: auto;
  background-color: #ffffff;
  border-top: 1px solid #ddd;
}

 .msg {
  border-radius: 12px;
  padding: 8px 12px;
  margin: 6px 0;
  font-size: 13px;
  max-width: 90%;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

   .msg.user {
  background: #d1f1d1;
  color: #1c381c;
  align-self: flex-end;
}

.msg.bot {
  background: #e6e6ff;
  color: #1d1d3a;
  align-self: flex-start;
}

    #input {
      display: flex;
      gap: 6px;
      padding: 10px;
      border-top: 1px solid #333;
      background-color: #1e1e1e;
    }

    #prompt {
      flex: 1;
      padding: 6px 8px;
      background: #252526;
      border: 1px solid #555;
      color: #eee;
      border-radius: 4px;
    }

    #sendBtn {
      background: #007acc;
      color: #fff;
      border: none;
      border-radius: 4px;
      padding: 6px 10px;
      cursor: pointer;
    }

    #sendBtn:hover {
      background: #0095ff;
    }
  </style>
</head>
<body>
  <div id="chat-container">
    <div id="header">
      <span>🤖 NancyAssist</span>
      <button id="close-btn">✖</button>
    </div>
    <div id="chatbox"></div>
    <div id="input">
      <input id="prompt" type="text" placeholder="Ask something..." />
      <button id="sendBtn">➤</button>
    </div>
  </div>

  <script>
    const vscode = acquireVsCodeApi();
    const chatbox = document.getElementById('chatbox');
    const input = document.getElementById('prompt');
    const button = document.getElementById('sendBtn');
    const closeBtn = document.getElementById('close-btn');
    const container = document.getElementById('chat-container');

    button.onclick = sendPrompt;
    input.addEventListener("keydown", e => { if (e.key === "Enter") sendPrompt(); });

    closeBtn.onclick = () => {
      container.style.display = "none";
    };

    function addMessage(text, who) {
      const div = document.createElement('div');
      div.className = 'msg ' + who;
      div.textContent = text;
      chatbox.appendChild(div);
      chatbox.scrollTop = chatbox.scrollHeight;
    }

    function sendPrompt() {
      const prompt = input.value.trim();
      if (!prompt) return;
      addMessage(prompt, 'user');
      input.value = '';
      vscode.postMessage({ prompt });
    }

    window.addEventListener('message', event => {
      const { reply } = event.data;
      addMessage(reply, 'bot');
    });
  </script>
</body>
</html>
`;
            // Handle messages inside the view (embedded)
            view.webview.onDidReceiveMessage(async (message) => {
                try {
                    const response = await fetch("http://localhost:11434/api/generate", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            model: "llama3",
                            prompt: message.prompt,
                            stream: false,
                        }),
                    });
                    const data = await response.json();
                    view.webview.postMessage({ reply: data.response });
                }
                catch (err) {
                    view.webview.postMessage({ reply: "⚠️ Error: " + err.message });
                }
            });
        },
    }));
}
//# sourceMappingURL=extension.js.map