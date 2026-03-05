let inactivityLink = 'https://app.prolific.com/submissions/complete?cc=CJ96TFPF';
let abortStudyLink = 'https://app.prolific.com/submissions/complete?cc=C1EW0YXJ';
let noConsentLink = 'https://app.prolific.com/submissions/complete?cc=CRRT67L4';
let sessionCompletedLink = 'https://app.prolific.com/submissions/complete?cc=CX4UW5M8';

function abortStudy() {
    if (confirm("Are you sure you want to abort the study? You will be redirected to Prolific and marked as incomplete.")) {
        studyInProgress = false;
        jatos.endStudyAndRedirect(abortStudyLink);
    }
}

window.noConsentLink = noConsentLink;
window.abortStudyLink = abortStudyLink;
window.inactivityLink = inactivityLink;
window.sessionCompletedLink = sessionCompletedLink;

document.addEventListener("DOMContentLoaded", function() {
    const noConsentLink = window.noConsentLink; 
    const anchor = document.getElementById("noConsentLink");
    if (anchor) {
        anchor.setAttribute("href", window.noConsentLink); 
        anchor.href = window.noConsentLink;
    }
});