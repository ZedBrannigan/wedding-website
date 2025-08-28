# Testing Google Sheets Integration with Localhost
## Helen & Tobi Wedding Website

This guide will help you test the Google Sheets integration using your local development server before deploying live.

---

## 🏠 **Step 1: Prepare Your Local Environment**

Make sure your wedding website is running locally:
```bash
cd /Users/tobi/Code/wedding-website
python3 -m http.server 8000
```

Your website should be accessible at: `http://localhost:8000`

---

## 📊 **Step 2: Create Your Test Google Spreadsheet**

1. **Go to Google Sheets**: https://sheets.google.com
2. **Create a new spreadsheet** named "Helen & Tobi Wedding Test"
3. **Create two sheets**:
   - **Sheet 1**: Rename to `Guestlist`
   - **Sheet 2**: Rename to `RSVPs`

### Set up the Guestlist Sheet:
Add these headers in row 1:
| A | B | C | D |
|---|---|---|---|
| Names | Guest Count | Invitation Link | RSVP Status |

### Add test guests (starting from row 2):
| Names | Guest Count | Invitation Link | RSVP Status |
|-------|-------------|-----------------|-------------|
| Hannes & Marion | 2 | (will be generated) | |
| Max Mustermann | 1 | (will be generated) | |
| Familie Schmidt | 4 | (will be generated) | |
| Anna & Peter | 2 | (will be generated) | |

---

## ⚙️ **Step 3: Set up Google Apps Script**

1. **Open Google Apps Script**: https://script.google.com
2. **Create a new project** named "Helen Tobi Wedding Test"
3. **Replace the default code** with the content from `google-apps-script.js`
4. **Update the configuration for localhost testing**:

```javascript
// Replace with your Google Sheets ID
const SPREADSHEET_ID = 'YOUR_GOOGLE_SHEETS_ID_HERE';

// For localhost testing, use your local URL
const WEDDING_WEBSITE_URL = 'http://localhost:8000';
```

### How to find your Spreadsheet ID:
- Open your test Google Sheet
- Look at the URL: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID_HERE/edit`
- Copy the long ID between `/d/` and `/edit`

---

## 🚀 **Step 4: Deploy the Test Script**

1. **In Google Apps Script**, click **Deploy** → **New Deployment**
2. **Choose type**: Web app
3. **Execute as**: Me
4. **Who has access**: Anyone
5. **Click Deploy**
6. **Authorize the script** when prompted
7. **Copy the Web App URL** (example: `https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec`)

---

## 🔗 **Step 5: Connect Localhost to Google Sheets**

Update your local `script.js` file:

1. **Open** `/Users/tobi/Code/wedding-website/script.js`
2. **Find the line**: `const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE';`
3. **Replace it with**: `const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';`

---

## 🔧 **Step 6: Generate Test Invitation Links**

1. **In Google Apps Script**, run the function `setupGuestListWithLinks`
   - Go to your script
   - Click the function dropdown
   - Select `setupGuestListWithLinks`
   - Click **Run**
   - **Authorize** when prompted

2. **Check your Google Sheet** - the "Invitation Link" column should now show:
   ```
   http://localhost:8000/?names=Hannes,Marion&guests=2
   http://localhost:8000/?names=Max%20Mustermann&guests=1
   http://localhost:8000/?names=Familie%20Schmidt&guests=4
   http://localhost:8000/?names=Anna,Peter&guests=2
   ```

---

## ✅ **Step 7: Test the Complete Flow**

### **Test 1: Personalized Link Display**
1. **Open**: `http://localhost:8000/?names=Hannes,Marion&guests=2`
2. **Verify**:
   - ✅ Main heading shows "Helen & Tobi heiraten"
   - ✅ Invitation shows "Hannes & Marion, wollt ihr mit uns Party machen?"
   - ✅ Guest names appear in the guest section
   - ✅ Adult count is pre-filled with "2"

### **Test 2: RSVP Submission (Attending)**
1. **Fill out the form**:
   - Select "Ja, wir kommen gerne! 🎉"
   - Adjust guest count if needed
   - Add a test message
2. **Submit the form**
3. **Check browser console** (F12) for:
   - ✅ "Sending RSVP to Google Sheets" message
   - ✅ "✅ RSVP sent to Google Sheets successfully" message
4. **Check your Google Sheet "RSVPs" tab**:
   - ✅ New row with Hannes & Marion's response
   - ✅ All data correctly saved

### **Test 3: RSVP Submission (Not Attending)**
1. **Open**: `http://localhost:8000/?names=Max%20Mustermann&guests=1`
2. **Fill out the form**:
   - Select "Leider können wir nicht kommen 😢"
   - Add a message if desired
3. **Submit the form**
4. **Verify**: Response appears in Google Sheets with "Nein" status

### **Test 4: Console Debugging**
1. **Open browser developer tools** (F12)
2. **Go to Console tab**
3. **Submit an RSVP** and watch for:
   - ✅ Request being sent
   - ✅ Success or error messages
   - ✅ No JavaScript errors

---

## 🎯 **Expected Results**

### **In Google Sheets "RSVPs" tab, you should see**:
| Timestamp | Names | Attending | Adults | Children | Message |
|-----------|-------|-----------|---------|----------|----------|
| 2024-xx-xx | Hannes & Marion | Ja | 2 | 0 | Test message |
| 2024-xx-xx | Max Mustermann | Nein | 0 | 0 | |

### **Website behavior**:
- ✅ Personalized greetings display correctly
- ✅ Guest counts pre-fill based on URL parameters
- ✅ Form submissions show confirmation messages
- ✅ Data is sent to Google Sheets in real-time

---

## 🐛 **Troubleshooting**

### **Links not working?**
- ✅ Check that your local server is running: `python3 -m http.server 8000`
- ✅ Verify the URL format: `http://localhost:8000/?names=Name1,Name2&guests=2`

### **Google Sheets not receiving data?**
- ✅ Check browser console for error messages
- ✅ Verify Google Script URL is correct in `script.js`
- ✅ Ensure Google Apps Script is deployed with "Anyone" access
- ✅ Test the Google Script URL directly in browser

### **Names not displaying correctly?**
- ✅ Check URL encoding: spaces should be `%20`, commas separate names
- ✅ Example: `Max%20Mustermann` for "Max Mustermann"

### **CORS errors?**
- ✅ Google Apps Script should handle CORS automatically
- ✅ Ensure the script is deployed as a web app

---

## 🚀 **Ready for Production?**

Once all tests pass:

1. **✅ Personalized links work correctly**
2. **✅ RSVP data saves to Google Sheets**
3. **✅ No console errors**
4. **✅ All guest scenarios tested**

**You're ready to deploy live!** 🎉

### **For production deployment**:
1. **Update `WEDDING_WEBSITE_URL`** in Google Apps Script to your live URL
2. **Re-run `setupGuestListWithLinks`** to generate production links
3. **Deploy your website** to your hosting platform
4. **Test one final time** with the live URL

---

## 📱 **WhatsApp Testing**

Test sending the localhost links via WhatsApp to yourself:

```
Hey! Test für Helen & Tobi Hochzeit:

http://localhost:8000/?names=Hannes,Marion&guests=2

Funktioniert der Link? 🎉
```

**Note**: Some messaging apps might not open localhost links - this is normal! They'll work perfectly once you deploy to a real domain.