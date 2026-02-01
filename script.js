document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle (Can be expanded later if needed)
    console.log("Pharmacy Website Loaded");

    // Add simple hover effects for product cards if needed
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.borderColor = 'var(--accent-color)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.borderColor = 'transparent';
        });
    });


    // Login Modal Logic
    const modal = document.getElementById("loginModal");
    const signInBtn = Array.from(document.querySelectorAll('.btn-primary')).find(el => el.textContent.trim() === 'Sign In');
    const closeBtn = document.getElementsByClassName("close")[0];

    if (signInBtn) {
        signInBtn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = "block";
        });
    }

    if (closeBtn) {
        closeBtn.onclick = function () {
            modal.style.display = "none";
        }
    }

    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    // Login Form Submit
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const submitBtn = loginForm.querySelector('button[type="submit"]');

            // Basic UI feedback
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Logging in...';
            submitBtn.disabled = true;

            try {
                const response = await fetch('http://localhost:3000/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });
                const data = await response.json();

                if (data.success) {
                    alert('Login Successful! Welcome ' + username);
                    modal.style.display = "none";
                    loginForm.reset();
                    if (signInBtn) signInBtn.innerText = "Logout"; // Simple state toggle
                } else {
                    alert('Login Failed: ' + data.message);
                }
            } catch (error) {
                console.error('Error:', error);
                alert('An error occurred during login. Is the server running?');
            } finally {
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});
