/* 
Super Charger Bank Book pos3 - Aug 2022 - MCL
2022.10 - Updated the device to use the observer functionality - MCL
*/

const sc3_deviceID = "SC_BankBook_pos3"

// Create a new observer instance:
const sc3_observer = new MutationObserver(function () {
    if (document.getElementById(sc3_deviceID)) {
        console.log(sc3_deviceID + " FOUND!", document.getElementById(sc3_deviceID).parentElement.parentElement.nodeName);
        sc3_observer.disconnect(); // STOP Observing
        sc3_checkReady();
    }
});

// Start the observer
sc3_observer.observe(document.querySelector('body'), { childList: true, subtree: true });

function sc3_checkReady() {
    if (!!document.querySelectorAll("[class^=banner-after] #" + sc3_deviceID)) {
        console.log(sc3_deviceID + " Moved and ready!")
        window.setTimeout(sc3_settupTarget, 1)
    } else {
        console.log(sc3_deviceID + " NOT Moved  yet, wait and try again.")
        window.setTimeout(sc3_checkReady, 100)
    }
}

var sc3TargetSet = false;

function sc3_settupTarget() {
    if (!sc3TargetSet) {
        sc3TargetSet = true

        gsap.registerPlugin(ScrollTrigger);

        ScrollTrigger.create({
            trigger: "#" + sc3_deviceID,
            start: "top center",
            once: false,
            onEnter: sc3_Animation,
            id: "st-" + sc3_deviceID
        });
    }
}

const sc3_timeline = gsap.timeline();
let sc3_freshTab = true;


function sc3_Animation() {
    getAwardDate();
    supercharger_timer(".sc3_timer", document.querySelector(".sc3_awardDateTarget").innerHTML);

    //TIMELINE HERE
    CSSPlugin.defaultTransformPerspective = 800;

    if (document.querySelector('#SC_BankBook_pos3').classList.contains('SC3_BankBook_mobile')) {

        sc3_timeline
            .to('#SC_BankBook_pos3 .bb-book-wrapper', { delay: 1, duration: .75, x: 115 })
            .to('#SC_BankBook_pos3 .bb-book-cover-container', { duration: 1.40, rotationY: -180, transformOrigin: "0% 0%", ease: "none" })
            .set('#SC_BankBook_pos3 .bb-book-cover-container .bb-book-cover', { autoAlpha: 0 }, "-=.7")
            .to('#SC_BankBook_pos3 .bb-giveaway-number-container', { duration: .25, autoAlpha: 1 })
            .to('#disclosureLaunch', { duration: .25, autoAlpha: 1 }, '>')
            .set('#SC_BankBook_pos3 .bb-stamp-container', { y: -300, scale: 3, visibility: 'visible' })
            .to('#SC_BankBook_pos3 .bb-stamp-container', { duration: .5, scale: 1, y: 0, ease: "back.out(1.7)" })
            .set('#SC_BankBook_pos3 .bb-cash', { delay: 1, y: -200, scale: 3, visibility: 'visible' })
            .to('#SC_BankBook_pos3 .bb-cash', { duration: .5, y: 0, scale: 1, ease: "back.out(1.7)" })
            .set('#SC_BankBook_pos3 .bb-date-container', { y: -200, scale: 3, visibility: 'visible' })
            .to('#SC_BankBook_pos3 .bb-date-container', { duration: .5, y: 0, scale: 1, ease: "back.out(1.7)" })
            .set('#SC_BankBook_pos3 .bb-content-bottom', { y: -200, visibility: 'visible' })
            .to('#SC_BankBook_pos3 .bb-content-bottom', { duration: 1, y: 0, ease: "none" })

    } else {

        sc3_timeline
            .to('#SC_BankBook_pos3 .bb-book-wrapper', { delay: 1, duration: .75, x: 140 })
            .to('#SC_BankBook_pos3 .bb-book-cover-container', { duration: 1.40, rotationY: -180, transformOrigin: "0% 0%", ease: "none" })
            .set('#SC_BankBook_pos3 .bb-book-cover-container .bb-book-cover', { autoAlpha: 0 }, "-=.7")
            .to('#SC_BankBook_pos3 .bb-giveaway-number-container', { duration: .25, autoAlpha: 1 })
            .to('#disclosureLaunch', { duration: .25, autoAlpha: 1 }, '<')
            .set('#SC_BankBook_pos3 .bb-stamp-container', { y: -300, scale: 3, visibility: 'visible' })
            .to('#SC_BankBook_pos3 .bb-stamp-container', { duration: .5, scale: 1, y: 0, ease: "back.out(1.7)" })
            .set('#SC_BankBook_pos3 .bb-cash', { delay: 1, y: -200, scale: 3, visibility: 'visible' })
            .to('#SC_BankBook_pos3 .bb-cash', { duration: .5, y: 0, scale: 1, ease: "back.out(1.7)" })
            .set('#SC_BankBook_pos3 .bb-date-container', { y: -200, scale: 3, visibility: 'visible' })
            .to('#SC_BankBook_pos3 .bb-date-container', { duration: .5, y: 0, scale: 1, ease: "back.out(1.7)" })
            .set('#SC_BankBook_pos3 .bb-content-bottom', { y: -300, visibility: 'visible' })
            .to('#SC_BankBook_pos3 .bb-content-bottom', { duration: 1, y: 0, ease: "none" })

    }

    document.querySelector('#disclosureLaunch').addEventListener('click', function (event) {
        event.preventDefault();
        displayDisclosureBox();
    });
    document.querySelectorAll('.disclosureBoxClose')[0].addEventListener('click', function (event) {
        event.preventDefault();
        closeDisclosureBox();
    });

}


function displayDisclosureBox() {
    gsap.set('#disclosureBox', {
        display: 'block', visibility: 'hidden', onComplete: () => {
            gsap.to('#disclosureBox', { duration: .5, autoAlpha: 1 });
        }
    });

    corsGetData();
}


function closeDisclosureBox() {
    gsap.to('#disclosureBox', {
        duration: .5, autoAlpha: 0, onComplete: () => {
            gsap.set('#disclosureBox', { display: 'none' });
        }
    })
}

function corsGetData() {
    const url = "https://cdn-imageconv.pchassets.com/SpectrumMedia/PresentationPackage/6064/2/Disclosure/TV_disclosure_Lotto_2_5MM.html";

    let createCORSRequest = function (method, url) {
        let xhr = new XMLHttpRequest();
        if ("withCredentials" in xhr) {

            // Check if the XMLHttpRequest object has a "withCredentials" property.
            // "withCredentials" only exists on XMLHTTPRequest2 objects.
            xhr.open(method, url, true);

        } else if (typeof XDomainRequest != "undefined") {

            // Otherwise, check if XDomainRequest.
            // XDomainRequest only exists in IE, and is IE's way of making CORS requests.
            xhr = new XDomainRequest();
            xhr.open(method, url);

        } else {

            // Otherwise, CORS is not supported by the browser.
            xhr = null;

        }
        return xhr;
    }

    let xhr = createCORSRequest('GET', url);
    if (!xhr) {
        throw new Error('CORS not supported');
    }

    xhr.onload = function () {
        // process the response.
        // console.log(xhr.response)
        corsSetData(xhr.response);
    };

    xhr.onerror = function () {
        console.log('There was an error!');
    };

    xhr.send();

}

function corsSetData(response) {

    const disclosureBox = document.querySelector("#disclosureBox")


    const parser = new DOMParser();
    const doc = parser.parseFromString(response, "text/html");

    const title = doc.querySelector("h4").innerHTML;
    const para = doc.querySelector("p").innerHTML;

    // console.log(title)
    // console.log(para)

    disclosureBox.getElementsByTagName('h4')[0].innerHTML = title;
    disclosureBox.getElementsByTagName('p')[0].innerHTML = para;


}

function getAwardDate() {
    const deadline = new Date(new Date().getTime() + (1 * 86400000));// increment 1 day
    document.querySelectorAll('.sc3_awardDateTarget')[0].innerHTML = (deadline.getMonth() + 1) + '/' + deadline.getDate() + '/' + deadline.getFullYear();
    document.querySelectorAll('.replay_sc3_awardDate')[0].innerHTML = (deadline.getMonth() + 1) + '/' + deadline.getDate();
}
