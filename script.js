// Vigenère encryption
function vigenereEncrypt(text, key) {
    let result = '';
    key = key.toUpperCase();
    for (let i = 0, j = 0; i < text.length; i++) {
      let c = text[i];
      if (c.match(/[a-z]/i)) {
        let isUpper = c === c.toUpperCase();
        let base = isUpper ? 65 : 97;
        result += String.fromCharCode(
          ((c.charCodeAt(0) - base + key.charCodeAt(j % key.length) - 65) % 26) + base
        );
        j++;
      } else {
        result += c;
      }
    }
    return result;
  }
  
  // Vigenère decryption
  function vigenereDecrypt(text, key) {
    let result = '';
    key = key.toUpperCase();
    for (let i = 0, j = 0; i < text.length; i++) {
      let c = text[i];
      if (c.match(/[a-z]/i)) {
        let isUpper = c === c.toUpperCase();
        let base = isUpper ? 65 : 97;
        result += String.fromCharCode(
          ((c.charCodeAt(0) - base - (key.charCodeAt(j % key.length) - 65) + 26) % 26) + base
        );
        j++;
      } else {
        result += c;
      }
    }
    return result;
  }
  
  // Encrypt plaintext input
  function encryptText() {
    const text = document.getElementById("plaintext").value;
    const key = document.getElementById("key").value;
    if (!text || !key) return alert("Enter both message and key!");
    const encrypted = vigenereEncrypt(text, key);
    document.getElementById("result").value = encrypted;
  }
  
  // Decrypt plaintext input
  function decryptText() {
    const text = document.getElementById("plaintext").value;
    const key = document.getElementById("key").value;
    if (!text || !key) return alert("Enter both message and key!");
    const decrypted = vigenereDecrypt(text, key);
    document.getElementById("result").value = decrypted;
  }
  
  // Encrypt File
  function encryptFile() {
    const fileInput = document.getElementById("fileInput").files[0];
    const key = document.getElementById("key").value;
    if (!fileInput || !key) return alert("Select a file and enter key!");
  
    const reader = new FileReader();
    reader.onload = function (e) {
      const text = e.target.result;
      const encrypted = vigenereEncrypt(text, key);
      document.getElementById("result").value = encrypted;
    };
    reader.readAsText(fileInput);
  }
  
  // Decrypt File
  function decryptFile() {
    const fileInput = document.getElementById("fileInput").files[0];
    const key = document.getElementById("key").value;
    if (!fileInput || !key) return alert("Select a file and enter key!");
  
    const reader = new FileReader();
    reader.onload = function (e) {
      const text = e.target.result;
      const decrypted = vigenereDecrypt(text, key);
      document.getElementById("result").value = decrypted;
    };
    reader.readAsText(fileInput);
  }
  
  // Download result as a file
  function downloadResult() {
    const resultText = document.getElementById("result").value;
    if (!resultText) return alert("No result to download!");
  
    const blob = new Blob([resultText], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "result.txt";
    link.click();
  }
  