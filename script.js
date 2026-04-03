javascript
// Function to handle luxury service selection
function selectService(element) {
    // Remove 'selected' class and update badge for all cards
    const allCards = document.querySelectorAll('.service-card');
    allCards.forEach(card => {
        card.classList.remove('selected');
        card.querySelector('.badge').innerText = 'Select';
    });

    // Add 'selected' class and update badge for the clicked card
    element.classList.add('selected');
    element.querySelector('.badge').innerText = 'Selected';
}

// Optional: Prevent redirection if no service is selected
document.getElementById('bookingForm')?.addEventListener('submit', function(e) {
    const selected = document.querySelector('.service-card.selected');
    if (!selected) {
        e.preventDefault();
        alert('Please select a luxury service to proceed.');
    }
});

// Security Page Redirect
function redirectToSMS() {
    // You can replace the number below with your specific manager number
    const managerNumber = "+1234567890"; 
    const message = encodeURIComponent("Hello Management, I have reviewed the Security Agreements and would like to proceed with the safety fee payment.");
    window.location.href = `sms:${managerNumber}?body=${message}`;
}
```

---
