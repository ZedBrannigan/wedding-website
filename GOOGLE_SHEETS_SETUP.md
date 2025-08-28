# Google Sheets Integration Setup Guide
## For Helen & Tobi Wedding Website

This guide will help you set up Google Sheets integration to:
1. **Track RSVP responses** automatically
2. **Generate personalized invitation links** for each guest
3. **Manage your guest list** in a spreadsheet

---

## 📋 Step 1: Create Your Google Spreadsheet

1. **Go to Google Sheets**: https://sheets.google.com
2. **Create a new spreadsheet** named "Helen & Tobi Wedding RSVPs"
3. **Create two sheets in your spreadsheet**:
   - **Sheet 1**: Rename to `Guestlist`
   - **Sheet 2**: Rename to `RSVPs`

### Set up the Guestlist Sheet:
Add these headers in row 1:
- **A1**: `Names` (e.g., "Josef & Karo", "Max Mustermann")
- **B1**: `Guest Count` (e.g., 2, 1, 4)  
- **C1**: `Invitation Link` (will be auto-generated)
- **D1**: `RSVP Status` (will be updated when people respond)

### Add your guests:
Starting from row 2, add your guests like this:
```
Row 2: Josef & Karo | 2 | (will be generated) | (will update)
Row 3: Max Mustermann | 1 | (will be generated) | (will update)  
Row 4: Familie Schmidt | 4 | (will be generated) | (will update)
```

---

## ⚙️ Step 2: Set Up Google Apps Script

1. **Open Google Apps Script**: https://script.google.com
2. **Create a new project** (click "New Project")
3. **Replace the default code** with the content from `google-apps-script.js`
4. **Update the configuration**:
   ```javascript
   // Find this line and replace with your spreadsheet ID
   const SPREADSHEET_ID = 'YOUR_GOOGLE_SHEETS_ID_HERE';
   
   // Find this line and replace with your website URL
   const WEDDING_WEBSITE_URL = 'https://your-website.com';
   ```

### How to find your Spreadsheet ID:
- Open your Google Sheet
- Look at the URL: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID_HERE/edit`
- Copy the long ID between `/d/` and `/edit`

---

## 🚀 Step 3: Deploy the Script

1. **In Google Apps Script**, click **Deploy** → **New Deployment**
2. **Choose type**: Web app
3. **Execute as**: Me
4. **Who has access**: Anyone
5. **Click Deploy**
6. **Copy the Web App URL** (you'll need this for the website)

---

## 🔗 Step 4: Connect Your Website

1. **Open `script.js`** in your wedding website folder
2. **Find this line**:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE';
   ```
3. **Replace it with your Web App URL** from step 3

---

## 📝 Step 5: Generate Invitation Links

1. **In Google Apps Script**, click **Run** → **setupGuestListWithLinks**
2. **Authorize the script** when prompted
3. **Check your Guestlist sheet** - the "Invitation Link" column should now be filled!

---

## 🎉 Step 6: Test Everything

### Test RSVP Submission:
1. **Open one of your generated invitation links**
2. **Fill out the RSVP form**
3. **Check your RSVPs sheet** - the response should appear automatically!

### Test Personalized Links:
- Each link shows the guest's name: "Josef & Karo, wollt ihr mit uns Party machen?"
- Guest count is pre-filled based on your spreadsheet

---

## 📊 How to Use Your Guest Management System

### Sending Invitations:
1. **Copy invitation links** from the "Invitation Link" column
2. **Send via WhatsApp, Email, or SMS**:
   ```
   Helen & Tobi heiraten! 💕
   
   Hier könnt ihr zusagen:
   [PASTE PERSONALIZED LINK]
   
   Wir freuen uns auf euch!
   ```

### Tracking Responses:
- **RSVPs sheet**: See all responses in real-time
- **Guestlist sheet**: Track who has responded
- **Filter/Sort**: Use Google Sheets features to analyze your data

### Managing Guest List:
- **Add more guests**: Just add new rows to the Guestlist sheet
- **Update guest count**: Change numbers in Guest Count column
- **Regenerate links**: Run `setupGuestListWithLinks` again

---

## 🔍 Troubleshooting

### Links not generating?
- Check that column headers match exactly: "Names", "Guest Count", "Invitation Link"
- Make sure SPREADSHEET_ID is correct in the script

### RSVPs not saving?
- Verify the Google Script Web App URL in `script.js`
- Check that the script is deployed with "Anyone" access

### Names not showing on website?
- Ensure invitation links include `?names=...&guests=...` parameters
- Test with: `http://localhost:8000/?names=Josef,Karo&guests=2`

---

## 📱 Example WhatsApp Messages

### For Couples:
```
Hey Josef & Karo! 

Helen & Tobi heiraten am [DATE]! 🎉

Hier könnt ihr zusagen:
[PERSONALIZED LINK]

Freuen uns riesig auf euch!
Helen & Tobi 💕
```

### For Single Guests:
```
Hi Max!

Helen & Tobi heiraten am [DATE]! 🎉  

Hier kannst du zusagen:
[PERSONALIZED LINK]

Hoffen sehr, dass du dabei bist!
Helen & Tobi 💕
```

---

## 🎯 Pro Tips

1. **Test first**: Use localhost links to test before going live
2. **Backup your data**: Download your spreadsheet regularly  
3. **Monitor responses**: Check the RSVPs sheet daily during invitation period
4. **Customize messages**: Edit the website text to match your style
5. **Send reminders**: Use the spreadsheet to track who hasn't responded

Your wedding website is now fully integrated with Google Sheets for professional RSVP management! 🎊