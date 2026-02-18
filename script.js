let pyodide;
let pyodideReady = false;

async function initPython() {
    pyodide = await loadPyodide();
    pyodideReady = true;
    document.getElementById("output").innerText = "Python llest ";
}

initPython();

document.getElementById("runBtn").addEventListener("click", async function () {
    if (!pyodideReady) {
        alert("Python encara s'està carregant...");
        return;
    }

    const code = document.getElementById("code").value;
    const outputDiv = document.getElementById("output");
    outputDiv.innerText = "";

    try {
        pyodide.runPython(`
import sys
from io import StringIO
sys.stdout = StringIO()
        `);

        pyodide.runPython(code);
        let output = pyodide.runPython("sys.stdout.getvalue()");
        outputDiv.innerText = output;

    } catch (error) {
        outputDiv.innerText = error;
    }
});
