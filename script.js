// Shift value for ASCII cipher
const SHIFT = 3;

function encryptText() {
  const input = document.getElementById("textInput").value;
  let result = "";

  for (let char of input) {
    result += String.fromCharCode(char.charCodeAt(0) + SHIFT);
  }

  document.getElementById("textOutput").value = result;
}

function decryptText() {
  const input = document.getElementById("textInput").value;
  let result = "";

  for (let char of input) {
    result += String.fromCharCode(char.charCodeAt(0) - SHIFT);
  }

  document.getElementById("textOutput").value = result;
}

function copyText() {
  const output = document.getElementById("textOutput");
  output.select();
  document.execCommand("copy");
  alert("Copied to clipboard!");
}

function resetFields() {
  document.getElementById("textInput").value = "";
  document.getElementById("textOutput").value = "";
}
