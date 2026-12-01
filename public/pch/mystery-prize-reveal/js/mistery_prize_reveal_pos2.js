/* 
Supercharger Mistery Prize Reveal - Feb 2023- MCL
*/

const sc2_deviceID = "SC_Mistery_Prize_Reveal_2"

// Create a new observer instance:
const sc2_observer = new MutationObserver(function() {
    if (document.getElementById(sc2_deviceID)) {
        console.log(sc2_deviceID+ " FOUND!", document.getElementById(sc2_deviceID).parentElement.parentElement.nodeName);
        sc2_observer.disconnect(); // STOP Observing
        sc2_checkReady();
    }
});

// Start the observer
sc2_observer.observe(document.querySelector('body'),{ childList: true,subtree: true });

function sc2_checkReady(){
    if(!!document.querySelectorAll("[class^=banner-after] #"+sc2_deviceID)){
        console.log(sc2_deviceID+" Moved and ready!")
        sc2_Animation();
    }else{
        console.log(sc2_deviceID+" NOT Moved  yet, wait and try again.")
        window.setTimeout(sc2_checkReady,100)
    }
}

const sc2_tl = new gsap.timeline({delay:0.25, paused: true, defaults:{duration:0.5}});


function sc2_Animation(){
        supercharger_timer(".sc2-timer",document.querySelector(".sc2-winnerSelectionDate").innerHTML)
        // contest_replayDateVariants("sc2_winnerSelectionDate", document.querySelector(".sc2-winnerSelectionDate").innerHTML)
        
        //TIMELINE HERE
        CSSPlugin.defaultTransformPerspective = 800;
        // const sc2 = document.getElementById('SC_Mistery_Prize_Reveal_2')
        const sc2_tl = gsap.timeline({ delay:1, defaults: { duration: 1, ease: "power1.inOut" } })

        if (document.querySelector('#SC_Mistery_Prize_Reveal_2').classList.contains('SC2_Mistery_mobile')) {
            //if it is mobile

            sc2_tl
            .to('#sc2-mpr-peel-container .sc2-mpr-back', {duration:.5, rotationX:-60, transformOrigin:"0% 0%", ease:"none"})    
            .to('#sc2-mpr-peel-container .sc2-mpr-back', {duration:.5, rotationX:0, transformOrigin:"0% 0%", ease:"none"}) 
            .to('#sc2-mpr-peel-container .sc2-mpr-back', {duration:.5, rotationX:-60, transformOrigin:"0% 0%", ease:"none"})    
            .to('#sc2-mpr-peel-container .sc2-mpr-back', {duration:.5, rotationX:0, transformOrigin:"0% 0%", ease:"none"}) 
            // .to('#sc2-mpr-peel-container .sc2-mpr-back', {duration:.5, rotationX:-60, transformOrigin:"0% 0%", ease:"none"})    
            // .to('#sc2-mpr-peel-container .sc2-mpr-back', {duration:.5, rotationX:0, transformOrigin:"0% 0%", ease:"none"})
            .to('#sc2-mpr-peel-container', {duration:.5, scale:.75, y:-185}, 'step') 
            .to(['.sc2-mpr-txt-1','.sc2-mpr-txt-2'], {duration:.5, y:-220}, 'step')
            .to('#sc2-mpr-peel-container .sc2-mpr-front-container', { y: 31 }, 'step')
            .to('#sc2-mpr-peel-container .sc2-mpr-back', { height: 246, top: 246 }, 'step')
            .to('#sc2-mpr-peel-container .sc2-mpr-back .sc2-mpr-badge', { marginTop: -50 }, 'step')
            .to('#sc2-mpr-peel-container .sc2-mpr-front', { height: 62, boxShadow: '0 -201px 34px -201px rgba(0,0,0,.1)' }, 'step')
            .to('#sc2-mpr-peel-container .sc2-mpr-front .sc2-mpr-badge', {marginTop: -270, backgroundColor: "transparent" }, 'step')
            .set('.sc2-eagle', {visibility:'hidden'}, 'step')
            .to('.sc2-mpr-bottom-panel', {duration:.33, autoAlpha:1, y:-100})
            .to('.sc2-mpr-yellow-bar', {duration:.75, width:265})
            .to('.sc2-mpr-yellow-bar-a', {duration:.75, width:170})

        } else {

        sc2_tl
        .to('#sc2-mpr-peel-container .sc2-mpr-back', {duration:.5, rotationX:-60, transformOrigin:"0% 0%", ease:"none"})    
        .to('#sc2-mpr-peel-container .sc2-mpr-back', {duration:.5, rotationX:0, transformOrigin:"0% 0%", ease:"none"}) 
        .to('#sc2-mpr-peel-container .sc2-mpr-back', {duration:.5, rotationX:-60, transformOrigin:"0% 0%", ease:"none"})    
        .to('#sc2-mpr-peel-container .sc2-mpr-back', {duration:.5, rotationX:0, transformOrigin:"0% 0%", ease:"none"}) 
        // .to('#sc2-mpr-peel-container .sc2-mpr-back', {duration:.5, rotationX:-60, transformOrigin:"0% 0%", ease:"none"})    
        // .to('#sc2-mpr-peel-container .sc2-mpr-back', {duration:.5, rotationX:0, transformOrigin:"0% 0%", ease:"none"}) 
        .to(['.sc2-mpr-txt-1','.sc2-mpr-txt-2'], {duration:.5, y:-410}, 'step')
        .to('#sc2-mpr-peel-container', {scale:.85, x:150, y: -110 }, 'step')
        .to('#sc2-mpr-peel-container .sc2-mpr-font-container', { y: 50 }, 'step')
        .to('#sc2-mpr-peel-container .sc2-mpr-back', { height: 470, top: 470 }, 'step')
        .to('#sc2-mpr-peel-container .sc2-mpr-back .sc2-mpr-badge', { marginTop: -10 }, 'step')
        .to('#sc2-mpr-peel-container .sc2-mpr-front', { height: 101, boxShadow: '0 -201px 34px -201px rgba(0,0,0,.1)' }, 'step')
        .to('#sc2-mpr-peel-container .sc2-mpr-front .sc2-mpr-badge', {marginTop: -437, backgroundColor: "transparent" }, 'step')
        .set('.sc2-eagle', {visibility:'hidden'}, 'step')
        .to('.sc2-mpr-bottom-panel', {duration:.33, autoAlpha:1, y:-180})
        .to('.sc2-mpr-yellow-bar', {duration:.75, width:695})
        
        }     

   sc2_tl.play();
}