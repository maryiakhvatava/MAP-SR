(function() {
    var inactivityWarningTime   = 30;    
    var inactivityCountdownTime = 30;    
    var inactivityUrl;
    try {
        // Try to use the global inactivityLink if it exists
        inactivityUrl = typeof inactivityLink !== 'undefined' ? inactivityLink : 'https://app.prolific.com/submissions/complete?cc=CJ96TFPF';
    } catch (e) {
        // Fallback to Prolific timeout URL if inactivityLink isn't defined
        inactivityUrl = 'https://app.prolific.com/submissions/complete?cc=CJ96TFPF';
    }
    // Internal variables
    var inactivitySeconds       = 0;
    var inactivityCountdown     = inactivityCountdownTime;
    var inactivityWarningVisible = false;
    var inactivityInterval, inactivityCountdownInterval;
    
    // Dynamically create the popup element 
    var inactivityWarning = document.createElement("div");
    inactivityWarning.id = "inactivityWarning";
    
    // Some basic styling :
    inactivityWarning.style.display         = "none";
    inactivityWarning.style.position        = "fixed";
    inactivityWarning.style.top             = "30%";
    inactivityWarning.style.left            = "50%";
    inactivityWarning.style.transform       = "translate(-50%, -50%)";
    inactivityWarning.style.background      = "#f8d7da";
    inactivityWarning.style.padding         = "20px";
    inactivityWarning.style.border          = "2px solid #f5c2c7";
    inactivityWarning.style.fontFamily      = "sans-serif";
    inactivityWarning.style.zIndex          = "9999";
    inactivityWarning.style.textAlign       = "center";
    inactivityWarning.style.maxWidth        = "400px";
    inactivityWarning.style.borderRadius    = "8px";
    inactivityWarning.style.boxShadow       = "0 2px 8px rgba(0,0,0,0.2)";
    
    // Warning text
    var warningText = document.createElement("p");
    warningText.textContent = "You have been idle for a while. Please continue with the study or you will be returned to Prolific!";
    inactivityWarning.appendChild(warningText);
    
    // Countdown text
    var countdownText = document.createElement("p");
    countdownText.innerHTML = 'Redirecting in <span id="inactivityCountdown">30</span> seconds...';
    inactivityWarning.appendChild(countdownText);

    document.body.appendChild(inactivityWarning);
    
    var inactivityCountdownEl = document.getElementById("inactivityCountdown");
    
    // Define the main functions
    
    //Reset inactivity timer on user activity
    function resetInactivityTimer() {
      inactivitySeconds = 0;
      if (inactivityWarningVisible) {
        hideInactivityWarning();
      }
    }
    
    //Start checking for inactivity
    function startInactivityCheck() {
      inactivityInterval = setInterval(function() {
        inactivitySeconds++;
        if (inactivitySeconds === inactivityWarningTime) {
          showInactivityWarning();
        }
      }, 1000); 
    }
    
    // Show the warning popup and start the countdown
    function showInactivityWarning() {
      inactivityWarningVisible = true;
      inactivityWarning.style.display = "block";
      
      // Reset the countdown number
      inactivityCountdown = inactivityCountdownTime;
      inactivityCountdownEl.textContent = inactivityCountdown;
      
      // Start counting down
      inactivityCountdownInterval = setInterval(function() {
        inactivityCountdown--;
        inactivityCountdownEl.textContent = inactivityCountdown;
        
        if (inactivityCountdown <= 0) {
          // Time is up; redirect
          window.location.href = inactivityUrl;
          return;
        }
      }, 1000);
    }
    
    // Hide the warning popup and clear the countdown
    function hideInactivityWarning() {
      inactivityWarningVisible = false;
      inactivityWarning.style.display = "none";
      clearInterval(inactivityCountdownInterval);
    }
    
    // Attach event listeners for user activity
    window.addEventListener("mousemove", resetInactivityTimer);
    window.addEventListener("keydown", resetInactivityTimer);
    window.addEventListener("click", resetInactivityTimer);
    
    // Initialize
    startInactivityCheck();
  })();
  