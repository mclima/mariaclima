//v1.53
// global way to SET values sessionstorage or cookie with auto PRIVATE test...
function _packageSetValue(inStrKey, inStrValue) {
    sessionStorage.setItem(inStrKey, inStrValue);
}

// global way to GET values sessionstorage or cookie with auto PRIVATE test...
function _packageGetValue(inStrKey) {
    return sessionStorage.getItem(inStrKey);
}
function doTheScroll(scrollVar, easeVar, timeVar) {
    // $("html,body").animate({ scrollTop: jQuery(scrollVar).offset().top-easeVar}, timeVar);
    // return false;
    document.querySelector(scrollVar).scrollIntoView({
        behavior: 'smooth'
    });
}

