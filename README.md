# 💒 Wedding Website - Helen & Tobi heiraten

A beautiful, interactive wedding website with Google Sheets integration that you can share with friends via WhatsApp to provide all the essential information about your special day.

## ✨ Features

### 🎯 **Personalized Invitations**
- **"Helen & Tobi heiraten"** prominently displayed
- **Custom messages**: "X (name), wollt ihr mit uns Party machen?"
- **Google Sheets Integration**: Track guest lists and generate personalized links automatically
- **Real-time RSVP tracking**: All responses automatically saved to your spreadsheet

### 🎞️ Beautiful Slideshow
- Stunning greeting slideshow with your couple photos and venue images
- Automatic slideshow with manual navigation controls
- Festive, party-like atmosphere with elegant animations

### 📝 Smart RSVP System
- **Personalized Invitations**: Send specific invite links with pre-filled names
- **Flexible Guest Management**: Guests can adjust party size (+1/+2 adults, children)
- **German Language Support**: "Josef & Karo, wollt ihr zu unserer Hochzeit kommen?"
- **Real-time Form Validation**: Smooth user experience with instant feedback

### 🏨 Hotel Booking Section
- List of local village accommodations
- Direct booking links and phone numbers
- Interactive "booked out" status that guests can update
- Persistent availability tracking using browser storage

### ⏰ Wedding Timeline
- Complete schedule of your wedding day
- Beautiful timeline design with times and locations
- Mobile-responsive layout

### 👶 Kids Recommendation
- Elegant section explaining your adult-only preference
- Warm, understanding tone for guests with children

## 🚀 Quick Start

1. **Clone or download** this repository
2. **Add your photos** to the `/images` folder (see images/README.md for details)
3. **Customize the content** in `index.html` with your specific details
4. **Serve the website** locally or deploy to any web hosting service

### Running Locally

```bash
# Option 1: Python (if you have Python installed)
python -m http.server 8000

# Option 2: Node.js (if you have Node.js installed)
npx serve .

# Then open: http://localhost:8000
```

## 🔗 Creating Personalized Invitation Links

The website supports personalized invitations through URL parameters:

### For couples:
```
https://your-website.com/?names=Josef,Karo&guests=2
```

### For single guests:
```
https://your-website.com/?names=Max%20Mustermann&guests=1
```

### For families:
```
https://your-website.com/?names=Familie%20Schmidt&guests=4
```

## 📊 **Google Sheets Integration**

Your website now automatically:
- **Tracks all RSVP responses** in a Google Spreadsheet
- **Generates personalized invitation links** for each guest in your list
- **Updates guest status** in real-time as people respond
- **Manages your entire guest list** from one central spreadsheet

### Quick Setup:
1. **Follow the guide**: See `GOOGLE_SHEETS_SETUP.md` for detailed instructions
2. **Create your guest list** in Google Sheets
3. **Run the script** to generate all personalized links
4. **Send links via WhatsApp** - each guest sees their personalized invitation!

**Example**: Josef & Karo will see "Josef & Karo, wollt ihr mit uns Party machen?"

## 🎨 Customization

### Updating Wedding Details

Edit the following in `index.html`:

- **Names**: Replace "Helen & Tobi" with your names
- **Timeline**: Update times, locations, and schedule in the timeline section
- **Hotels**: Update hotel names, phone numbers, and booking links
- **Contact**: Update email address in the footer

### Google Sheets Configuration

Edit the following in `script.js` and `google-apps-script.js`:

- **Google Script URL**: Update with your deployed Web App URL
- **Spreadsheet ID**: Update with your Google Sheets ID
- **Website URL**: Update with your live website URL

### Styling Changes

The website uses a warm, romantic color palette. Key colors in `styles.css`:

- **Primary Gold**: `#d4a574` 
- **Secondary Gold**: `#c9956d`
- **Background**: `#f8f4f0`

### Adding Your Photos

1. Add these images to the `/images` folder:
   - `couple-1.jpg` - Your main couple photo
   - `venue-1.jpg` & `venue-2.jpg` - Venue photos
   - `hotel-1.jpg`, `hotel-2.jpg`, `hotel-3.jpg` - Hotel photos

2. The website will automatically use your photos!

## 📱 Mobile Responsive

The website is fully responsive and looks beautiful on:
- 📱 Mobile phones
- 📱 Tablets  
- 💻 Desktop computers
- 🖥️ Large screens

## 🌐 Deployment Options

### Free Hosting Services:
- **GitHub Pages**: Push to GitHub and enable Pages
- **Netlify**: Drag and drop your folder
- **Vercel**: Connect your GitHub repository
- **Firebase Hosting**: Google's hosting platform

### Custom Domain:
Most services support custom domains like `josef-and-karo.com`

## 🛠️ Technical Details

- **Pure HTML, CSS, JavaScript** - No frameworks needed
- **No backend required** - Fully static website
- **Font**: Google Fonts (Playfair Display + Open Sans)
- **Icons**: Font Awesome
- **Responsive**: CSS Grid and Flexbox
- **Storage**: Browser localStorage for hotel availability

## 📁 File Structure

```
wedding-website/
├── index.html              # Main website file
├── styles.css              # All styling and animations
├── script.js               # Interactive functionality + Google Sheets
├── google-apps-script.js   # Google Apps Script for Sheets integration
├── GOOGLE_SHEETS_SETUP.md  # Detailed setup guide for Sheets integration
├── images/                 # Your wedding photos
│   └── README.md          # Photo guidelines
└── README.md              # This file
```

## 💡 Tips for Success

1. **Test on mobile** - Most guests will view on phones
2. **Optimize photos** - Keep images under 2MB for fast loading
3. **Share via WhatsApp** - The personal links work perfectly in chat apps
4. **Update hotel availability** - Check with venues regularly
5. **Backup RSVPs** - Consider a simple form service for important RSVPs

## 🎉 What Your Guests Will Love

- **Personal touch** with their names in the invitation
- **Easy RSVP** with intuitive guest count adjustments
- **Helpful hotel information** with real-time availability
- **Clear timeline** so they know what to expect
- **Beautiful design** that matches your wedding's elegance
- **Mobile-friendly** for checking details on the go

## 🤝 Contributing

Feel free to customize this template for your own wedding! If you make improvements, consider sharing them back with the community.

## 📄 License

Free to use for personal wedding websites. Have a wonderful celebration! 💕

---

**Made with ❤️ for Helen & Tobi's special day**

**Google Sheets Integration**: Seamlessly track RSVPs and manage your guest list!
