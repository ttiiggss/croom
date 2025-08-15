# 🔧 Nostr Classroom Troubleshooting Guide

This guide helps you resolve common issues when running Nostr Classroom.

## 🚀 Quick Start (Choose Your Method)

### Method 1: Python (Recommended)
```bash
python start.py
# or
python3 start.py
```

### Method 2: Windows Batch File
```cmd
start.bat
```

### Method 3: Unix/Linux/Mac Shell Script
```bash
./start.sh
```

### Method 4: Manual Python Server
```bash
python -m http.server 8000
# Then open: http://localhost:8000/test.html
```

### Method 5: Node.js
```bash
npx http-server -p 8000 -o
```

## 🔍 Step-by-Step Debugging

### Step 1: Test Page First
Always start with the test page to diagnose issues:
```
http://localhost:8000/test.html
```

This page will:
- ✅ Check if Nostr extension is installed
- ✅ Verify required methods are available  
- ✅ Test public key retrieval
- ✅ Test event signing

### Step 2: Common Issues and Solutions

#### ❌ "Nostr extension not found"

**Cause**: No NIP-07 compatible browser extension installed.

**Solutions**:
1. Install a Nostr browser extension:
   - **Alby** (Recommended): https://getalby.com/
   - **nos2x**: Chrome Web Store
   - **Flamingo**: https://flamingo.me/

2. Restart your browser after installation
3. Make sure the extension is enabled
4. Check if extension is working on other Nostr sites

#### ❌ "Failed to get public key"

**Cause**: Extension installed but not configured.

**Solutions**:
1. Open your Nostr extension
2. Create a new account or import existing keys
3. Make sure the extension is unlocked
4. Try refreshing the page

#### ❌ "Extension methods not available" 

**Cause**: Extension doesn't implement NIP-07 correctly.

**Solutions**:
1. Try a different extension (Alby is most reliable)
2. Update your current extension
3. Check extension settings for permissions

#### ❌ "Cannot access localhost"

**Cause**: Server not running or wrong port.

**Solutions**:
1. Make sure you started a server (don't just open index.html directly)
2. Check if port 8000 is free: `netstat -an | grep 8000`
3. Try a different port: `python -m http.server 8080`
4. Check firewall settings

#### ❌ "CORS errors" or "Loading issues"

**Cause**: Opening HTML file directly instead of through server.

**Solutions**:
1. Must use HTTP server (http://localhost:8000)
2. Never open file:// URLs directly
3. Use any HTTP server (Python, Node.js, PHP, etc.)

#### ❌ "WebSocket connection failed"

**Cause**: Network or relay issues.

**Solutions**:
1. Check internet connection
2. Try different relays in app.js
3. Check if corporate firewall blocks WebSockets
4. The app will work with local storage even if relays fail

### Step 3: Browser Developer Tools

Open Developer Tools (F12) and check:

1. **Console Tab**: Look for JavaScript errors
2. **Network Tab**: Check if files are loading
3. **Application Tab**: Check localStorage for saved data

Common console errors and fixes:

```javascript
// Error: Cannot read property 'getPublicKey' of undefined
// Fix: Install Nostr extension

// Error: Failed to construct 'WebSocket'  
// Fix: Check relay URLs in app.js

// Error: Refused to connect to 'ws://...'
// Fix: Make sure relay URLs use 'wss://' not 'ws://'
```

## 🛠️ Advanced Troubleshooting

### Check Extension Installation
```javascript
// Paste in browser console:
console.log('Nostr extension:', typeof window.nostr);
console.log('Methods:', window.nostr ? Object.keys(window.nostr) : 'none');
```

### Test Extension Manually
```javascript
// Paste in browser console:
window.nostr.getPublicKey()
  .then(pk => console.log('Public key:', pk))
  .catch(err => console.error('Error:', err));
```

### Test Event Signing
```javascript
// Paste in browser console:
window.nostr.signEvent({
  kind: 1,
  created_at: Math.floor(Date.now() / 1000),
  tags: [],
  content: 'test'
}).then(event => console.log('Signed event:', event))
  .catch(err => console.error('Signing error:', err));
```

## 🔧 Configuration Issues

### Relay Problems
If relays aren't connecting, edit `app.js`:

```javascript
// Find this line and modify relays:
this.relays = [
    'wss://relay.damus.io',  // Try this first
    'wss://nos.lol',
    // Comment out problematic relays
    // 'wss://tigs.nostr1.com',
];
```

### Extension Permissions
Some extensions require explicit permissions:

1. Click extension icon in browser
2. Go to settings/permissions
3. Allow access to localhost
4. Allow signing events

## 📱 Platform-Specific Issues

### Windows
- Use `start.bat` for automatic setup
- May need to allow Python through Windows Defender
- PowerShell execution policy might block scripts

### macOS  
- Use `./start.sh` 
- May need to allow apps in Security & Privacy
- Ensure Python 3 is installed (not just Python 2)

### Linux
- Use `./start.sh`
- Most distributions have Python pre-installed
- Check if port 8000 is available

## 🚨 Emergency Fallbacks

### If Nothing Works:

1. **Use online HTTP server**: Upload files to any web hosting
2. **VS Code Live Server**: Install Live Server extension
3. **XAMPP/WAMP**: Install local Apache server  
4. **Different browser**: Try Chrome, Firefox, Edge
5. **Different extension**: Try all available Nostr extensions

### Minimal Test
Create a simple test file:

```html
<!DOCTYPE html>
<html>
<head><title>Nostr Test</title></head>
<body>
  <button onclick="test()">Test Nostr</button>
  <div id="result"></div>
  <script>
    async function test() {
      try {
        const pk = await window.nostr.getPublicKey();
        document.getElementById('result').innerHTML = `✅ Works! PK: ${pk}`;
      } catch(e) {
        document.getElementById('result').innerHTML = `❌ Error: ${e.message}`;
      }
    }
  </script>
</body>
</html>
```

## 📞 Getting Help

If you're still stuck:

1. **Check browser console** for specific error messages
2. **Try the test page** first: `http://localhost:8000/test.html`
3. **Test with minimal example** above
4. **Try different Nostr extension** (Alby usually works best)
5. **Test on different device/browser** to isolate the issue

## ✅ Success Checklist

- [ ] HTTP server running (not file:// URL)
- [ ] Nostr extension installed and configured
- [ ] Extension has permissions for localhost
- [ ] Browser allows WebSocket connections
- [ ] No CORS errors in console
- [ ] Test page shows all green checkmarks

Once all items are checked, the main app should work perfectly! 🎉
