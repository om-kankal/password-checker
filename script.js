// Password Strength Checker
function checkPasswordStrength(password) {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%^&*()_+]/.test(password)) strength++;

    if (strength <= 1) return "Weak";
    if (strength === 2) return "Medium";
    return "Strong";
}

document.getElementById("passwordInput").addEventListener("input", function () {
    let password = this.value;
    let strength = checkPasswordStrength(password);
    document.getElementById("passwordStrength").innerText = "Strength: " + strength;
    showLoading("passwordLoader");
});

// Simulated Phishing URL Checker
document.getElementById("checkUrlButton").addEventListener("click", function () {
    let url = document.getElementById("urlInput").value;
    showLoading("urlLoader");

    setTimeout(function() {
        checkPhishingUrl(url);
    }, 1000); // 1-second delay
});

// This is a simplified, simulated phishing URL checker
function checkPhishingUrl(url) {
    const knownPhishingUrls = [
        "http://phishingsite.com",
        "http://maliciouswebsite.com",
        "http://dangerouslink.com"
    ];

    if (url === "") {
        document.getElementById("urlStatus").innerText = "Please enter a URL.";
        hideLoading("urlLoader");
        return;
    }

    // Simulating phishing detection (for demo purposes)
    if (knownPhishingUrls.includes(url)) {
        document.getElementById("urlStatus").innerText = "This URL is a known phishing site!";
    } else {
        document.getElementById("urlStatus").innerText = "This URL seems safe.";
    }
    hideLoading("urlLoader");
}

// Show loading spinner
function showLoading(loaderId) {
    document.getElementById(loaderId).style.display = "inline-block";
}

// Hide loading spinner
function hideLoading(loaderId) {
    document.getElementById(loaderId).style.display = "none";
}
