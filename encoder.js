<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Data Encryptor</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Courier New', monospace;
            background: #0a0e27;
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
            color: #00ff00;
        }
        
        .container {
            background: #1a1f3a;
            border: 2px solid #00ff00;
            border-radius: 4px;
            box-shadow: 0 0 20px rgba(0, 255, 0, 0.2), inset 0 0 20px rgba(0, 255, 0, 0.05);
            padding: 40px;
            max-width: 900px;
            width: 100%;
            position: relative;
        }
        
        .container::before {
            content: '> ENCRYPTION TERMINAL v1.0';
            position: absolute;
            top: 10px;
            left: 15px;
            font-size: 11px;
            color: #00ff00;
            opacity: 0.6;
        }
        
        h1 {
            color: #00ff00;
            margin-bottom: 10px;
            text-align: center;
            font-size: 28px;
            text-shadow: 0 0 10px #00ff00;
            letter-spacing: 3px;
        }
        
        .subtitle {
            text-align: center;
            color: #00cc00;
            margin-bottom: 30px;
            font-size: 12px;
            opacity: 0.8;
        }
        
        .section {
            margin-bottom: 30px;
        }
        
        .section-title {
            color: #00ff00;
            font-size: 13px;
            font-weight: bold;
            margin-bottom: 10px;
            text-transform: uppercase;
            letter-spacing: 2px;
            border-bottom: 1px solid #00ff00;
            padding-bottom: 8px;
            opacity: 0.9;
        }
        
        textarea {
            width: 100%;
            padding: 12px;
            border: 1px solid #00ff00;
            border-radius: 3px;
            font-family: 'Courier New', monospace;
            font-size: 12px;
            resize: vertical;
            min-height: 120px;
            transition: all 0.3s;
            background: #0f1422;
            color: #00ff00;
        }
        
        textarea:focus {
            outline: none;
            border-color: #00ff00;
            box-shadow: 0 0 15px rgba(0, 255, 0, 0.4), inset 0 0 10px rgba(0, 255, 0, 0.1);
        }
        
        textarea::placeholder {
            color: #004d00;
            opacity: 0.7;
        }
        
        .button-group {
            display: flex;
            gap: 12px;
            margin-top: 12px;
            flex-wrap: wrap;
        }
        
        button {
            flex: 1;
            min-width: 150px;
            padding: 10px 20px;
            border: 1px solid #00ff00;
            border-radius: 3px;
            font-size: 12px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s;
            text-transform: uppercase;
            letter-spacing: 1px;
            font-family: 'Courier New', monospace;
            background: #0f1422;
            color: #00ff00;
        }
        
        button:hover {
            box-shadow: 0 0 15px rgba(0, 255, 0, 0.5), inset 0 0 10px rgba(0, 255, 0, 0.1);
            transform: translateY(-2px);
        }
        
        button:active {
            transform: translateY(0);
        }
        
        .btn-encrypt {
            border-color: #00ff00;
        }
        
        .btn-decrypt {
            border-color: #00ff00;
        }
        
        .btn-copy {
            border-color: #00ff00;
            padding: 8px 15px;
            min-width: 100px;
            font-size: 11px;
        }
        
        .info-box {
            background: #0f1422;
            border: 1px solid #00ff00;
            border-left: 3px solid #00ff00;
            padding: 15px;
            border-radius: 3px;
            margin-bottom: 20px;
            font-size: 12px;
            color: #00cc00;
            line-height: 1.6;
            box-shadow: inset 0 0 10px rgba(0, 255, 0, 0.05);
        }
        
        .info-box strong {
            color: #00ff00;
        }
        
        .info-box code {
            background: #1a1f3a;
            padding: 2px 6px;
            border-radius: 2px;
            color: #00ff00;
        }
        
        .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 15px;
            margin-top: 15px;
        }
        
        .stat-item {
            background: #0f1422;
            padding: 12px;
            border-radius: 3px;
            border: 1px solid #00666600;
            border-left: 2px solid #00ff00;
        }
        
        .stat-label {
            font-size: 10px;
            color: #008800;
            text-transform: uppercase;
            margin-bottom: 5px;
            letter-spacing: 1px;
        }
        
        .stat-value {
            font-size: 16px;
            font-weight: bold;
            color: #00ff00;
            text-shadow: 0 0 5px #00ff00;
        }
        
        .copy-feedback {
            display: none;
            position: fixed;
            top: 20px;
            right: 20px;
            background: #0f1422;
            color: #00ff00;
            padding: 15px 25px;
            border: 1px solid #00ff00;
            border-radius: 3px;
            font-weight: bold;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            box-shadow: 0 0 15px rgba(0, 255, 0, 0.4);
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        .copy-feedback.show {
            display: block;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🔐 Data Encryptor</h1>
        <p class="subtitle">Custom Hex-to-Special-Char Encoding</p>
        
        <div class="info-box">
            <strong>How it works:</strong> Text → Hexadecimal → Special format (%cc%b4, %cc%b5, %cc%b6, %cc%b7) → 
            Embedded in <code>nvg.hyperData:/</code> URI format
        </div>
        
        <!-- Encryption Section -->
        <div class="section">
            <div class="section-title">📝 Input Text</div>
            <textarea id="inputText" placeholder="Enter text or code to encrypt..."></textarea>
            <div class="button-group">
                <button class="btn-encrypt" onclick="encryptData()">Encrypt</button>
            </div>
            <div class="stats">
                <div class="stat-item">
                    <div class="stat-label">Input Length</div>
                    <div class="stat-value" id="inputLength">0</div>
                </div>
            </div>
        </div>
        
        <!-- Encrypted Output Section -->
        <div class="section">
            <div class="section-title">🔒 Encrypted Output</div>
            <textarea id="encryptedOutput" placeholder="Encrypted data will appear here..." readonly></textarea>
            <div class="button-group">
                <button class="btn-copy" onclick="copyToClipboard('encryptedOutput')">Copy Output</button>
            </div>
            <div class="stats">
                <div class="stat-item">
                    <div class="stat-label">Output Length</div>
                    <div class="stat-value" id="outputLength">0</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Compression Ratio</div>
                    <div class="stat-value" id="compressionRatio">0%</div>
                </div>
            </div>
        </div>
        
        <!-- Decryption Section -->
        <div class="section">
            <div class="section-title">🔓 Decrypt Data</div>
            <textarea id="encryptedInput" placeholder="Paste the nvg.hyperData:/ URI here to decrypt..."></textarea>
            <div class="button-group">
                <button class="btn-decrypt" onclick="decryptData()">Decrypt</button>
            </div>
        </div>
        
        <!-- Decrypted Output Section -->
        <div class="section">
            <div class="section-title">📄 Decrypted Output</div>
            <textarea id="decryptedOutput" placeholder="Decrypted data will appear here..." readonly></textarea>
            <div class="button-group">
                <button class="btn-copy" onclick="copyToClipboard('decryptedOutput')">Copy Output</button>
            </div>
        </div>
    </div>
    
    <div class="copy-feedback" id="copyFeedback">✓ Copied to clipboard!</div>
    
    <script>
        // Simple encoding: each char is encoded as base-4 digits (4,5,6,7)
        // Then each digit is converted to %cc%bX format
        
        function textToHex(text) {
            // Use Array.from to properly handle all Unicode characters including emojis
            const codePoints = Array.from(text);
            let hex = '';
            for (const char of codePoints) {
                const code = char.codePointAt(0);
                hex += code.toString(16).padStart(6, '0'); // Use 6 digits for full Unicode range
            }
            return hex;
        }
        
        function hexToText(hex) {
            let text = '';
            // Process 6 hex digits at a time
            for (let i = 0; i < hex.length; i += 6) {
                const codePoint = parseInt(hex.substr(i, 6), 16);
                text += String.fromCodePoint(codePoint);
            }
            return text;
        }
        
        function hexToSpecialEncoding(hex) {
            // Convert each hex digit to base-4 combining marks
            const accentCodes = [0x0300, 0x0301, 0x0302, 0x0303];
            
            let encoded = '';
            for (let i = 0; i < hex.length; i++) {
                const digit = parseInt(hex[i], 16);
                
                // Convert hex digit (0-15) to 4 base-4 digits
                let base4 = [];
                let n = digit;
                for (let j = 0; j < 2; j++) {
                    base4.unshift(n % 4);
                    n = Math.floor(n / 4);
                }
                
                // Encode as combining marks
                for (const b4 of base4) {
                    encoded += String.fromCharCode(accentCodes[b4]);
                }
            }
            
            return encoded;
        }
        
        function specialEncodingToHex(encoded) {
            // Decode combining marks back to hex digits
            const accentCodes = [0x0300, 0x0301, 0x0302, 0x0303];
            const digits = [];
            
            for (let i = 0; i < encoded.length; i++) {
                const code = encoded.charCodeAt(i);
                const idx = accentCodes.indexOf(code);
                if (idx !== -1) {
                    digits.push(idx);
                }
            }
            
            // Convert groups of 2 base-4 digits back to hex digits
            let hex = '';
            for (let i = 0; i < digits.length; i += 2) {
                let hexDigit = 0;
                if (i + 1 < digits.length) {
                    hexDigit = digits[i] * 4 + digits[i + 1];
                } else if (i < digits.length) {
                    hexDigit = digits[i];
                }
                hex += hexDigit.toString(16);
            }
            
            return hex;
        }
        
        function encryptData() {
            const input = document.getElementById('inputText').value;
            
            if (!input) {
                alert('Please enter text to encrypt');
                return;
            }
            
            // Step 1: Convert to hex
            const hex = textToHex(input);
            console.log('Hex:', hex);
            
            // Step 2: Convert hex to special encoding (combining marks)
            const specialEncoded = hexToSpecialEncoding(hex);
            console.log('Special encoded:', specialEncoded);
            
            // Step 3: Build the final URI with Λ as base character and all accents stacked on it
            const final = `nvg.hyperData:/Λ${specialEncoded}/;`;
            
            // Update output
            document.getElementById('encryptedOutput').value = final;
            document.getElementById('outputLength').textContent = final.length;
            
            const ratio = ((1 - (final.length / input.length)) * 100).toFixed(1);
            document.getElementById('compressionRatio').textContent = (ratio > 0 ? '+' : '') + ratio + '%';
            document.getElementById('inputLength').textContent = input.length;
        }
        
        function decryptData() {
            const input = document.getElementById('encryptedInput').value.trim();
            
            if (!input) {
                alert('Please enter encrypted data to decrypt');
                return;
            }
            
            try {
                // Format is: nvg.hyperData:/Λ[COMBINING_MARKS]/;
                // The combining marks are stacked directly on Λ
                
                const startMarker = 'Λ';
                const endMarker = '/;';
                
                const startIdx = input.indexOf(startMarker);
                const endIdx = input.indexOf(endMarker);
                
                if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
                    throw new Error('Invalid format: expected nvg.hyperData:/Λ...../;');
                }
                
                // Extract the combining marks after Λ (skip the Λ itself)
                const encodedData = input.substring(startIdx + 1, endIdx);
                console.log('Extracted encoded:', encodedData);
                
                if (!encodedData || encodedData.length === 0) {
                    throw new Error('No encoded data found');
                }
                
                // Decode the special encoding back to hex
                const hex = specialEncodingToHex(encodedData);
                console.log('Decoded hex:', hex);
                
                if (!hex || hex.length === 0) {
                    throw new Error('Failed to decode hex');
                }
                
                // Convert hex back to text
                const text = hexToText(hex);
                console.log('Decoded text:', text);
                
                document.getElementById('decryptedOutput').value = text;
            } catch (error) {
                alert('Error decrypting data: ' + error.message);
                console.error('Decrypt error:', error);
            }
        }
        
        function copyToClipboard(elementId) {
            const element = document.getElementById(elementId);
            if (!element.value) {
                alert('Nothing to copy');
                return;
            }
            
            element.select();
            document.execCommand('copy');
            
            const feedback = document.getElementById('copyFeedback');
            feedback.classList.add('show');
            setTimeout(() => {
                feedback.classList.remove('show');
            }, 2000);
        }
        
        // Update input length on keyup
        document.getElementById('inputText').addEventListener('keyup', () => {
            document.getElementById('inputLength').textContent = 
                document.getElementById('inputText').value.length;
        });
    </script>
</body>
</html>
