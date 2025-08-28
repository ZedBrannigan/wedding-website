// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeSlideshow();
    initializeNavigation();
    initializeRSVP();
    initializeHotelAvailability();
    initializeSmoothScrolling();
    parseInvitationURL();
});

// Slideshow functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function initializeSlideshow() {
    // Auto-advance slideshow every 5 seconds
    setInterval(() => {
        changeSlide(1);
    }, 5000);
}

function showSlide(n) {
    if (n >= slides.length) currentSlide = 0;
    if (n < 0) currentSlide = slides.length - 1;
    
    // Hide all slides
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Show current slide
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function changeSlide(n) {
    currentSlide += n;
    showSlide(currentSlide);
}

function currentSlideSet(n) {
    currentSlide = n - 1;
    showSlide(currentSlide);
}

// Make functions globally available
window.changeSlide = changeSlide;
window.currentSlide = currentSlideSet;

// Mobile Navigation
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on nav links
        document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }));
    }
}

// RSVP Functionality
function initializeRSVP() {
    const attendingRadios = document.querySelectorAll('input[name="attending"]');
    const guestCountSection = document.getElementById('guest-count-section');
    const rsvpForm = document.getElementById('rsvp-form');
    
    // Show/hide guest count section based on attendance
    attendingRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'yes') {
                guestCountSection.style.display = 'block';
                // Animate the appearance
                setTimeout(() => {
                    guestCountSection.style.opacity = '1';
                }, 10);
            } else {
                guestCountSection.style.display = 'none';
            }
        });
    });
    
    // Handle form submission
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', handleRSVPSubmission);
    }
}

// Guest counter functionality
let adultCount = 2;
let childrenCount = 0;

function changeGuestCount(type, change) {
    if (type === 'adults') {
        adultCount = Math.max(1, adultCount + change);
        document.getElementById('adults-count').textContent = adultCount;
    } else if (type === 'children') {
        childrenCount = Math.max(0, childrenCount + change);
        document.getElementById('children-count').textContent = childrenCount;
    }
}

// Make function globally available
window.changeGuestCount = changeGuestCount;

// Parse invitation URL parameters
function parseInvitationURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const guests = urlParams.get('guests');
    const names = urlParams.get('names');
    
    if (guests && names) {
        // Decode the names
        const guestNames = decodeURIComponent(names).split(',');
        updateInvitationDisplay(guestNames);
        
        // Set default guest count
        adultCount = parseInt(guests) || 2;
        document.getElementById('adults-count').textContent = adultCount;
    }
}

function updateInvitationDisplay(guestNames) {
    const invitationText = document.getElementById('invitation-text');
    const guestNamesContainer = document.getElementById('guest-names');
    
    if (guestNames.length === 1) {
        invitationText.textContent = `${guestNames[0]}, willst du mit uns Party machen?`;
    } else if (guestNames.length === 2) {
        invitationText.textContent = `${guestNames[0]} & ${guestNames[1]}, wollt ihr mit uns Party machen?`;
    } else {
        invitationText.textContent = `${guestNames.join(', ')}, wollt ihr mit uns Party machen?`;
    }
    
    // Display guest names
    guestNamesContainer.innerHTML = '';
    guestNames.forEach(name => {
        const nameDiv = document.createElement('div');
        nameDiv.className = 'guest-name';
        nameDiv.textContent = name.trim();
        guestNamesContainer.appendChild(nameDiv);
    });
}

// RSVP Form Submission with Google Sheets Integration
function handleRSVPSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const attending = formData.get('attending');
    const message = formData.get('message');
    
    // Get current URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const guestNames = urlParams.get('names') ? decodeURIComponent(urlParams.get('names')).split(',') : ['Guest'];
    
    // Prepare RSVP data
    const rsvpData = {
        guests: guestNames,
        attending: attending === 'yes',
        adultCount: attending === 'yes' ? adultCount : 0,
        childrenCount: attending === 'yes' ? childrenCount : 0,
        message: message || '',
        timestamp: new Date().toISOString()
    };
    
    // Send to Google Sheets (if configured)
    sendToGoogleSheets(rsvpData);
    
    // Show confirmation
    showRSVPConfirmation(rsvpData);
}

// Google Sheets Integration
function sendToGoogleSheets(rsvpData) {
    // Replace with your Google Apps Script Web App URL
    // For localhost testing: Paste your deployed Google Script URL here
    const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE';
    
    const data = {
        names: rsvpData.guests.join(' & '),
        attending: rsvpData.attending ? 'Ja' : 'Nein',
        adults: rsvpData.adultCount,
        children: rsvpData.childrenCount,
        message: rsvpData.message,
        timestamp: rsvpData.timestamp
    };
    
    // Only send if Google Script URL is configured
    if (GOOGLE_SCRIPT_URL !== 'YOUR_GOOGLE_SCRIPT_URL_HERE') {
        console.log('Sending RSVP to Google Sheets:', data);
        fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(result => {
            console.log('✅ RSVP sent to Google Sheets successfully:', result);
        })
        .catch(error => {
            console.error('❌ Error sending to Google Sheets:', error);
        });
    } else {
        console.log('⚠️  Google Script URL not configured - RSVP not sent to sheets');
    }
}

function showRSVPConfirmation(rsvpData) {
    const rsvpCard = document.querySelector('.rsvp-card');
    
    if (rsvpData.attending) {
        rsvpCard.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🎉</div>
                <h3 style="color: #d4a574; margin-bottom: 1rem;">Wunderbar!</h3>
                <p style="font-size: 1.2rem; margin-bottom: 1rem;">
                    Vielen Dank für eure Zusage!
                </p>
                <p style="color: #666;">
                    ${rsvpData.guests.join(' & ')}<br>
                    ${rsvpData.adultCount} Erwachsene${rsvpData.adultCount !== 1 ? '' : 'r'}
                    ${rsvpData.childrenCount > 0 ? ` + ${rsvpData.childrenCount} Kind${rsvpData.childrenCount !== 1 ? 'er' : ''}` : ''}
                </p>
                <p style="margin-top: 2rem; font-style: italic; color: #888;">
                    Wir freuen uns darauf, mit euch zu feiern! 💕
                </p>
            </div>
        `;
    } else {
        rsvpCard.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">💝</div>
                <h3 style="color: #d4a574; margin-bottom: 1rem;">Danke!</h3>
                <p style="font-size: 1.2rem; margin-bottom: 1rem;">
                    Schade, dass ihr nicht dabei sein könnt, aber wir danken euch, dass ihr uns Bescheid gegeben habt.
                </p>
                <p style="margin-top: 2rem; font-style: italic; color: #888;">
                    Ihr werdet uns an unserem besonderen Tag fehlen! 💕
                </p>
            </div>
        `;
    }
    
    // Add a subtle animation
    rsvpCard.style.transform = 'scale(0.95)';
    setTimeout(() => {
        rsvpCard.style.transform = 'scale(1)';
    }, 100);
}

// Hotel Availability Management
function initializeHotelAvailability() {
    // Load availability from localStorage if available
    loadHotelAvailability();
}

function toggleAvailability(button) {
    const isAvailable = button.classList.contains('available');
    const statusText = button.querySelector('.status-text');
    
    if (isAvailable) {
        button.classList.remove('available');
        button.classList.add('booked');
        statusText.textContent = 'Ausgebucht';
    } else {
        button.classList.remove('booked');
        button.classList.add('available');
        statusText.textContent = 'Verfügbar';
    }
    
    // Save to localStorage
    saveHotelAvailability();
}

// Make function globally available
window.toggleAvailability = toggleAvailability;

function saveHotelAvailability() {
    const hotels = [];
    document.querySelectorAll('.availability-btn').forEach((btn, index) => {
        hotels.push({
            index: index,
            available: btn.classList.contains('available')
        });
    });
    localStorage.setItem('hotelAvailability', JSON.stringify(hotels));
}

function loadHotelAvailability() {
    const saved = localStorage.getItem('hotelAvailability');
    if (saved) {
        const hotels = JSON.parse(saved);
        hotels.forEach(hotel => {
            const btn = document.querySelectorAll('.availability-btn')[hotel.index];
            if (btn) {
                const statusText = btn.querySelector('.status-text');
                if (hotel.available) {
                    btn.classList.add('available');
                    btn.classList.remove('booked');
                    statusText.textContent = 'Verfügbar';
                } else {
                    btn.classList.remove('available');
                    btn.classList.add('booked');
                    statusText.textContent = 'Ausgebucht';
                }
            }
        });
    }
}

// Smooth Scrolling
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Utility function to create personalized invitation links
function createInvitationLink(names, guestCount = 2) {
    const baseURL = window.location.origin + window.location.pathname;
    const params = new URLSearchParams();
    params.set('names', names);
    params.set('guests', guestCount.toString());
    return `${baseURL}?${params.toString()}`;
}

// Make utility function globally available for easy link generation
window.createInvitationLink = createInvitationLink;

// Example usage (you can call this in the browser console):
// createInvitationLink("Josef,Karo", 2)
// createInvitationLink("Max Mustermann", 1)

// Animation observers for scroll-triggered animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    document.querySelectorAll('.hotel-card, .timeline-item, .recommendation-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize scroll animations after page load
window.addEventListener('load', initializeScrollAnimations);