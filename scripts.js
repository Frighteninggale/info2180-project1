/* Add your JavaScript to this file */
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('email-input');
    const messageDiv = document.querySelector('.newsletter .message');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); 
        
        const emailAddress = emailInput.value.trim();

        let messageText = '';

        if (emailAddress === '') {
            messageText = "Please enter a valid email address.";
        } else {
            messageText = `Thank you! Your email address \`${emailAddress}\` has been added to our mailing list!`;
        }

        messageDiv.textContent = messageText;
        
        if (emailAddress !== '') {
            emailInput.value = '';
        }
    });
});

