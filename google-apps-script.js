/**
 * Google Apps Script for Helen & Tobi Wedding Website
 * 
 * This script handles:
 * 1. Receiving RSVP submissions from the wedding website
 * 2. Storing them in a Google Sheets spreadsheet
 * 3. Generating personalized invitation links for each guest
 * 
 * Setup Instructions:
 * 1. Go to script.google.com
 * 2. Create a new project
 * 3. Replace the default code with this script
 * 4. Update SPREADSHEET_ID with your Google Sheets ID
 * 5. Deploy as a web app with Execute as: Me, Access: Anyone
 * 6. Copy the web app URL and update it in script.js
 */

// Replace with your Google Sheets ID
const SPREADSHEET_ID = 'YOUR_GOOGLE_SHEETS_ID_HERE';
const GUEST_LIST_SHEET = 'Guestlist'; // Sheet with invited guests
const RSVP_SHEET = 'RSVPs'; // Sheet for RSVP responses

// Your wedding website URL (update this with your actual URL)
const WEDDING_WEBSITE_URL = 'https://your-website.com'; // or http://localhost:8000 for testing

/**
 * Handle POST requests from the wedding website (RSVP submissions)
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    
    // Open the spreadsheet
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let rsvpSheet = ss.getSheetByName(RSVP_SHEET);
    
    // Create RSVP sheet if it doesn't exist
    if (!rsvpSheet) {
      rsvpSheet = ss.insertSheet(RSVP_SHEET);
      // Add headers
      rsvpSheet.getRange(1, 1, 1, 6).setValues([[
        'Timestamp', 'Names', 'Attending', 'Adults', 'Children', 'Message'
      ]]);
    }
    
    // Add the RSVP data
    const row = [
      new Date(data.timestamp),
      data.names,
      data.attending,
      data.adults || 0,
      data.children || 0,
      data.message || ''
    ];
    
    rsvpSheet.appendRow(row);
    
    return ContentService
      .createTextOutput(JSON.stringify({ success: true, message: 'RSVP recorded' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    Logger.log('Error in doPost: ' + error.toString());
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handle GET requests (for testing and generating links)
 */
function doGet(e) {
  const action = e.parameter.action;
  
  if (action === 'generateLinks') {
    return generateAllInvitationLinks();
  }
  
  return ContentService
    .createTextOutput(JSON.stringify({ message: 'Helen & Tobi Wedding RSVP System' }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Generate personalized invitation links for all guests in the spreadsheet
 * Call this function to populate the "Invitation Link" column
 */
function generateAllInvitationLinks() {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let guestSheet = ss.getSheetByName(GUEST_LIST_SHEET);
    
    // Create guest sheet if it doesn't exist
    if (!guestSheet) {
      guestSheet = ss.insertSheet(GUEST_LIST_SHEET);
      // Add sample headers and data
      guestSheet.getRange(1, 1, 1, 4).setValues([[
        'Names', 'Guest Count', 'Invitation Link', 'RSVP Status'
      ]]);
      
      // Add sample guest entries
      const sampleGuests = [
        ['Josef & Karo', 2],
        ['Max Mustermann', 1],
        ['Familie Schmidt', 4],
        ['Anna & Peter', 2]
      ];
      
      for (let i = 0; i < sampleGuests.length; i++) {
        guestSheet.getRange(i + 2, 1, 1, 2).setValues([sampleGuests[i]]);
      }
    }
    
    const data = guestSheet.getDataRange().getValues();
    const headers = data[0];
    
    // Find column indexes
    const nameCol = headers.indexOf('Names');
    const guestCountCol = headers.indexOf('Guest Count');
    const linkCol = headers.indexOf('Invitation Link');
    
    if (nameCol === -1 || guestCountCol === -1 || linkCol === -1) {
      throw new Error('Required columns not found. Please ensure your sheet has columns: Names, Guest Count, Invitation Link');
    }
    
    // Generate links for each guest
    for (let i = 1; i < data.length; i++) {
      const names = data[i][nameCol];
      const guestCount = data[i][guestCountCol] || 2;
      
      if (names && names.trim() !== '') {
        const invitationLink = createInvitationLink(names, guestCount);
        guestSheet.getRange(i + 1, linkCol + 1).setValue(invitationLink);
      }
    }
    
    return ContentService
      .createTextOutput(JSON.stringify({ 
        success: true, 
        message: 'Invitation links generated successfully',
        count: data.length - 1 
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    Logger.log('Error generating links: ' + error.toString());
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Create a personalized invitation link
 */
function createInvitationLink(names, guestCount = 2) {
  const encodedNames = encodeURIComponent(names);
  return `${WEDDING_WEBSITE_URL}?names=${encodedNames}&guests=${guestCount}`;
}

/**
 * Manual function to run for testing - generates links for all guests
 * Run this from the Apps Script editor to populate your guest list
 */
function setupGuestListWithLinks() {
  generateAllInvitationLinks();
}

/**
 * Get RSVP statistics
 */
function getRSVPStats() {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const rsvpSheet = ss.getSheetByName(RSVP_SHEET);
    
    if (!rsvpSheet) {
      return { attending: 0, notAttending: 0, total: 0 };
    }
    
    const data = rsvpSheet.getDataRange().getValues();
    let attending = 0;
    let notAttending = 0;
    
    // Skip header row
    for (let i = 1; i < data.length; i++) {
      if (data[i][2] === 'Ja') attending++;
      else if (data[i][2] === 'Nein') notAttending++;
    }
    
    return {
      attending: attending,
      notAttending: notAttending,
      total: attending + notAttending
    };
    
  } catch (error) {
    Logger.log('Error getting stats: ' + error.toString());
    return { error: error.toString() };
  }
}