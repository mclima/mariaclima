// Mystery Box Savings Device - Desktop - November 2023

/* ******* CONFETTI ANIMATION ****** */
const AnimateConfetti = {
  init() {

    AnimateConfetti.emitterSize = 20;
    AnimateConfetti.dotQuantity = 200;
    AnimateConfetti.dotSizeMin = 8;
    AnimateConfetti.dotSizeMax = 10;
    AnimateConfetti.speed = 2.4;
    AnimateConfetti.gravity = 0.7;
    AnimateConfetti.explosionQuantity = 5;
    AnimateConfetti.emitter = document.querySelector('#emitter');
    AnimateConfetti.explosions = [];
    AnimateConfetti.currentExplosion = 0;
    AnimateConfetti.container;
    AnimateConfetti.i;
    AnimateConfetti.move;

    for (AnimateConfetti.i = 0; AnimateConfetti.i < AnimateConfetti.explosionQuantity; AnimateConfetti.i++) {
      AnimateConfetti.container = document.createElement('div');
      AnimateConfetti.container.className = 'dot-container';
      document.body.appendChild(AnimateConfetti.container);
      AnimateConfetti.explosions.push({
          container: AnimateConfetti.container,
          animation: AnimateConfetti.createExplosion(AnimateConfetti.container)
        });
      }
    
    AnimateConfetti.move = gsap.timeline({
      paused: true
    }).fromTo(AnimateConfetti.emitter, {
      duration: 0.4, 
      left: '40%'
    }, {
      left: '60%',
      ease: Linear.easeNone
    }).fromTo(AnimateConfetti.emitter, {
      duration: 0.4,
      left: '60%'
    }, {
      left: '40%',
      ease: Linear.easeNone
    });
    
    AnimateConfetti.play();
  
  },
 
  createExplosion() {
    gsap.registerPlugin(Physics2DPlugin);
    var tl = gsap.timeline({paused: true}),
    dots = [],
    angle, duration, length, dot, i, size, r, g, b;
    for (i = 0; i < AnimateConfetti.dotQuantity; i++) {
      dot = document.createElement('div');
      dots.push(dot);
      dot.className = 'dot';
      r = AnimateConfetti.getRandom(30, 255);
      g = AnimateConfetti.getRandom(30, 230);
      b = AnimateConfetti.getRandom(30, 230);
      TweenLite.set(dot, {
        backgroundColor: 'rgb('+r+','+g+','+b+')',
        visibility: 'hidden'
      });
      size = AnimateConfetti.getRandom(AnimateConfetti.dotSizeMin, AnimateConfetti.dotSizeMax);
      AnimateConfetti.container.appendChild(dot);
      angle = AnimateConfetti.getRandom(0.65, 0.85) * Math.PI * 2; // a vector pointed up
      // get maximum distance from the center, factoring in size of dot, and then pick a random spot along that vector to plot a point
      length = Math.random() * (AnimateConfetti.emitterSize / 2 - size / 2);
      duration = 3 + Math.random();
      // place the dot at a random spot within the emitter, and set its size
      gsap.set(dot, {
        x: Math.cos(angle) * length, 
        y: Math.sin(angle) * length, 
        width: size, 
        height: size, 
        xPercent: -50, 
        yPercent: -50,
        visibility: 'hidden',
        force3D: true
      });
      tl.to(dot, duration / 2, {
        opacity: 0,
        ease:"rough({strength: 3, points: 50, template: strong.inOut, taper: both, randomize: false})"
      }, 0).to(dot, duration, {
        visibility: 'visible',
        rotationX: '-='+AnimateConfetti.getRandom(720, 1440),
        rotationZ: '+='+AnimateConfetti.getRandom(720, 1440),
        physics2D: {
          velocity: "random(200, 650)",
          angle: "random(250, 290)",
          // velocity: gsap.utils.random(200, 650),        
          // angle: gsap.utils.random(250, 290),
          gravity: 500
          // angle: angle * 180 / Math.PI, // translate radians to degrees
          // velocity: (100 + Math.random() * 250) * speed, // initial velocity
          // gravity: 700 * gravity,
          // friction: getRandom(0.1, 0.15)
        }
       }, 0).to(dot, 1.25 + Math.random(), {
        opacity: 0
      }, duration / 2);
    }
    return tl;
  },

  explode(element) {
    var bounds = element.getBoundingClientRect(),
    // alert( document.querySelector('#emitter'))
    // var bounds = document.querySelector('#emitter').getBoundingClientRect(),
    explosion;
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (++AnimateConfetti.currentExplosion === AnimateConfetti.explosions.length) {
      AnimateConfetti.currentExplosion = 0;
    }
    explosion = AnimateConfetti.explosions[AnimateConfetti.currentExplosion];
    // console.log('explosion', explosion)
    gsap.set(explosion.container, {
      x: bounds.left + bounds.width / 2,
      // y: bounds.top + bounds.height / 2
      y: bounds.top + scrollTop + 2 * AnimateConfetti.emitterSize
      // x:703.9286499023438,
      // y:625.4239959716797
    });
    explosion.animation.restart();
  },

  getRandom(min, max) {
    var rand = min + Math.random() * (max - min);
    return rand;
  },
  
  play() {
    AnimateConfetti.move.play(0);
    var intervalCount = 0,
    interval = setInterval(function() {
      if (intervalCount < 5) {
        AnimateConfetti.explode(AnimateConfetti.emitter);
        intervalCount++;
      } else {
        clearInterval(interval);
      }
    }, 150);
  }
};

/* ******* CAROUSLEL ANIMATION ****** */
const CarouselMB = {
  init: function() {
      var self = this;
      self.carousel = document.querySelector('.mb-carousel-wrapper');
      self.carouselWidth = self.carousel.offsetWidth;
      self.carouselContainer = self.carousel.querySelector('.mb-carousel-container');
      self.cloned1 = self.carouselContainer.cloneNode(true);
      self.cloned2 = self.carouselContainer.cloneNode(true);
      // self.carouselTL = gsap.timeline({ repeat:-1 });

      self.carouselContainerWidth = self.carouselContainer.querySelectorAll('.mb-button').length * 226;
      self.time = 5;

      self.carouselContainer.style.width = self.carouselContainerWidth + 'px';
      self.cloned1.classList.add('cloned1');
      self.cloned1.classList.remove('cloned0');
      self.cloned2.classList.add('cloned2');
      self.cloned2.classList.remove('cloned0');
      self.carousel.prepend(self.cloned1);
      self.carousel.append(self.cloned2);
     

      self.animateCarouselMB();
  },
  animateCarouselMB: function() {
      var self = this;

      self.carouselTL = gsap.timeline({repeat:-1, onUpdate: () => {
      let x1 = self.cloned1.getBoundingClientRect().x; 
      if(x1 < -663){
        // console.log('x1',x1)
        self.cloned2.after(self.cloned1);
      } 
      }});
      self.carouselTL
          .to(['.cloned0', '.cloned1', '.cloned2'],{ delay:1, duration:1, x: '-=226', ease:'none'})
          .to( ['.cloned0', '.cloned1', '.cloned2'], { delay:1, duration:1, x: '-=226', ease:'none'})
          .to(['.cloned0', '.cloned1', '.cloned2'], {delay:1, duration:1, x: '-=226', ease:'none'})
  },
  
  stop: function() {
    var self = this;
    self.carouselTL.pause();
  }
};

document.addEventListener('DOMContentLoaded', function () {

	mb_device_callback()

});

//Pre loader function that calls the global device placement, and callback functions...
function mb_device_callback(){
	const param1 = 'mb_Content';
	console.log(param1+" Callback Launched...")

    setSavings();
    let mb_Content_DeviceDiv = document.querySelector("#"+param1),
      mb_Content_mobSelector = mb_Content_DeviceDiv.classList.contains("mobile");

    let mb_Content_Timeline = gsap.timeline();
      mb_Content_Timeline.to(mb_Content_DeviceDiv,{duration:0.5,opacity:1,ease:'none'})

      gsap.to('.mb-stage-1', {duration:.5, autoAlpha:1}); 
                          
        // Timeline declarations
        const timeline = gsap.timeline();
        const burstTimeline = gsap.timeline();
        //BURST animaton
        if (
          navigator.userAgent.indexOf("MSIE") !== -1 ||
          navigator.appVersion.indexOf("Trident/") > 0
        ) {
          /* Microsoft Internet Explorer 11 detected in. */
          burstTimeline.set('.mb-burst', {
            left: "-25%",
            right: 0,
            top: "-25%",
            bottom: 0
          });
        }
        burstTimeline.to('.mb-burst', {
          duration:30,
          rotation: "+=360",
          transformOrigin: "50% 50%",
          ease: "none",
          repeat: -1
        });

        //Desktop or mobile switch -- If animations are different...
            if(!mb_Content_mobSelector){
            	console.log("Desktop");	
              timeline
              .set('.mb-txt-2', {scale:4, transformOrigin:'center center', y:-500}) 
              .to('.mb-txt-2', {duration:.5, scale:1, y:0, ease: "power2.inOut"})  
              .set('.mb_Content_ConBtn', {visibility:'visible', y:500}) 
              .to('.mb_Content_ConBtn', {duration:.5, y:0, ease: "power2.inOut"})
  
            }else{
            	console.log("Mobile");

              timeline
                .set('.mb-txt-2', {scale:0, transformOrigin:'center center'})
                .to('.mb-txt-2', {duration:.5, scale:1, ease: "none"})
              
              CarouselMB.init();
              
            }
          
        //Desktop or mobile switch -- If animations are different...
        if (!sessionStorage.getItem("msdevice")) {
            //Code that looks at the device's button...
            document.querySelectorAll('.mb-button').forEach((item) => {
                item.addEventListener('click', function(e){
                    e.preventDefault();                
                    
                      // console.log("Contest Button clicked");
                      if(!document.querySelector('#mb_Content').classList.contains("mobile")){
                        // console.log("Desktop");	
                        animateBoxes(item, burstTimeline);

                        //Button handling Code that looks at if this device is in a lightbox.			
                        buttonHandling();
                        //Button handling Code that looks at if this device is in a lightbox.		
                      } else {
                        // console.log("Mobile");
                        CarouselMB.stop();
                        let banners = Array.from(item.parentNode.parentNode.classList);
                        let parentDiv = banners.filter((banner) => banner.startsWith("cloned"));
                        animateBoxesMobile(item, burstTimeline,parentDiv.toString());
                      }
                      document.querySelectorAll('.mb-box').forEach((item) => {
                          item.style.pointerEvents = 'none';
                      });
                },{once:true});
            });

            document.querySelectorAll('.mb-box').forEach((item) => {
              item.addEventListener('click', function(e){
                  e.preventDefault();   
                  // console.log("Box clicked");
                  if(!document.querySelector('#mb_Content').classList.contains("mobile")){
                    // console.log("Desktop");	
                    animateBoxes(item, burstTimeline);			
                    buttonHandling();
                  } else {
                    // console.log("Mobile");
                    CarouselMB.stop();
                    // console.log(item.parentNode.parentNode.classList);
                    //convert classList to array
                    let banners = Array.from(item.parentNode.parentNode.classList);
                    let parentDiv = banners.filter((banner) => banner.startsWith("cloned"));
                    // console.log(parentDiv.toString())
                    animateBoxesMobile(item, burstTimeline, parentDiv.toString());
                  }
                  item.style.pointerEvents = 'none';
              },{once:true});
          });

        } else {
             
              burstTimeline.pause();
 
              if(!document.querySelector('#mb_Content').classList.contains("mobile")){
                gsap.set(['.mb-button.mb_Content_ConBtn','.mb-box-row', '.mb-txt-1', '.mb-txt-2'], {display:'none'});
                gsap.set('.mb-disclosure', {visibility:'visible'});
                gsap.set('.mb-stage-3', {display:'block', marginTop:150});
                gsap.set(['#id-savings-0 .mb-txt-5', '#id-savings-0 .mb-txt-6','#id-savings-0 .mb-txt-7',,'#id-savings-0 .mb-txt-8'], {scale:1, marginTop:50 });
              
              } else {
                CarouselMB.stop();              
                gsap.set(['.mb-button','.mb-box-row', '.mb-txt-1', '.mb-txt-2'], {display:'none'});
                gsap.set('.mb-disclosure', {visibility:'visible'});
                gsap.set('.mb-stage-3', {display:'block', marginTop:50});
                gsap.set(['#id-savings-0 .mb-txt-5', '#id-savings-0 .mb-txt-6','#id-savings-0 .mb-txt-7','#id-savings-0 .mb-txt-8'], {scale:1 })
              
              }
                
          }

	
}

function setSavings() {
  let showDeviceSavings;
  //Set proper Savings version From XML Dropdown
  if (document.location.host === "spectrum.pch.com") {
      showDeviceSavings = window.SpectrumPackageFacade.GetContentVariables('#mb_Content', '-- Insert Banners After Ad Units --');	
      //console.log("showDeviceSavings", showDeviceSavings)
  } else {
      //for demo in design, if there is "version" in URL, execute code below, else do nothing and will display house
      if (document.location.search.indexOf("Savings") > -1) {
          showDeviceSavings = {
              Savings:  getURLValue("Savings")
          }
          console.log("version found in URL=", showDeviceSavings)			
      } else {
          showDeviceSavings = {
              Savings: "50ff"
          }
      }
  }
  displayDeviceSavings(showDeviceSavings.Savings);
  console.log("showDeviceSavings ", showDeviceSavings.Savings);
}

//function to show the different OB Contest Savings versions
function displayDeviceSavings(version) {
	if (version) {
		//after click show specific savings
		switch (version.toString()) {
			case "5off": default:
                //console.log("5off");		
                setSavingsID('.mb-5off');
                break;
            case "5offorder":
                //console.log("5offorder");	
                setSavingsID('.mb-5offorder');							
                break;			
            case "20perc":
                //console.log("20perc);
                setSavingsID('.mb-20perc');
                break;
            case "25perc":
                //console.log("25perc");
                setSavingsID('.mb-25perc');
                break;

		}
	}
}

function setSavingsID(val) {
	var savings = document.querySelectorAll(val);
	for( var i = 0; i < savings.length; i++ ){
		savings[i].style.display = 'block';
		savings[i].setAttribute('id','id-savings-' + i);
	}
}

function calculateCenter(element){
  let x = element.getBoundingClientRect().x;
  let width = element.getBoundingClientRect().width;
  let cx = window.innerWidth / 2;
  let xVector = cx-(width/2)-x;
  return [xVector];
}

function animateBoxes(item, burstTimeline) {
    let mb_Content_ConBtn = document.querySelectorAll(".mb_Content_ConBtn");
    let numberArray = ['1','2','3'];
    const timelineBox = gsap.timeline({
        onStart:() => {
          burstTimeline.pause();
        }
    });
      // mb_Content_BtnPulse.pause();
      gsap.to(mb_Content_ConBtn,{duration:.5,opacity:0,ease:'none'});
      if (numberArray.includes(item.dataset.number)) {
          //remove value from array
          numberArray = numberArray.filter(e => e !== item.dataset.number);
          // console.log(numberArray)
          numberArray.forEach((val) => {
              gsap.to(`.mb-box-${val}`, {duration:.5, autoAlpha:0})
          })
          gsap.to(['.mb-txt-1', '.mb-txt-2'], {duration:.5, autoAlpha:0})
          
          if(item.dataset.number === '1') {
            let xAxisCenter = calculateCenter(document.querySelector('.mb-box-1'));
              timelineBox
                  // .to('.mb-box-1', {duration:.5, scale:1.5, x:xAxisCenter}, 'step1')
                  .to('.mb-box-1', {duration:.5, scale:1.5, x:255}, 'step1')
                  .to('.mb-box-row', {duration:.5, y:60, ease:'none'}, 'step1')
                  .to('.mb-box-1', {duration:.5, y:-50, ease:'none'}, 'step1')
          }
          if(item.dataset.number === '2') {
              timelineBox
                  .to('.mb-box-2', {duration:.5, scale:1.5}, 'step1')
                  .to('.mb-box-row', {duration:.5, y:60, ease:'none'}, 'step1')
                  .to('.mb-box-2', {duration:.5, y:-50, ease:'none'}, 'step1')
          } 
          if(item.dataset.number === '3') {
            // let xAxisCenter = calculateCenter(document.querySelector('.mb-box-3'));
              timelineBox
                  // .to('.mb-box-3', {duration:.5, scale:1.5, x:xAxisCenter}, 'step1')
                  .to('.mb-box-3', {duration:.5, scale:1.5, x:-255}, 'step1')
                  .to('.mb-box-row', {duration:.5, y:60, ease:'none'}, 'step1')
                  .to('.mb-box-3', {duration:.5, y:-50, ease:'none'}, 'step1')
          }

          // sessionStorage.setItem("msdevice", item.dataset.number); 

          timelineBox
              .call( () => {
                AnimateConfetti.init();         
              })
              .set('.mb-stage-2', {display:'block'}, 'stages')
              .set('.mb-stage-3', {display:'block'}, 'stages')
              .to('.mb-txt-3', {duration:.5, autoAlpha:1, ease:'none', onStart:()=> {
                document.querySelector(`.mb-box-${item.dataset.number} .mb-box-back`).appendChild(document.querySelector('.mb-stage-3'))            
              }}, 'stages')             
              .to(`.mb-box-${item.dataset.number} .mb-box-lid`, {duration:2, y:-750, onStart:() => {
                if (document.querySelector('.mb-5offorder#id-savings-0')) {
                  timelineBox
                  .to('.mb-txt-3', {duration:.33, y:-20, ease:'none'},'step2-=2')
                  .to(['#id-savings-0 .mb-txt-5','#id-savings-0 .mb-txt-7','#id-savings-0 .mb-txt-8'], {duration:.33, scale:.3, y:-80, ease:'none'},'step2-=2')
                  .to(['#id-savings-0 .mb-txt-7','#id-savings-0 .mb-txt-8'], {duration:.33, y:-145, scale:.6, ease:'none'}, 'step2-=1.7')
                  .to('#id-savings-0 .mb-txt-5', {duration:1, y:-130, scale:.6, onComplete:() => {
                    const timeline = gsap.timeline();
                    timeline
                      .to(['#id-savings-0 .mb-txt-5','#id-savings-0 .mb-txt-7','#id-savings-0 .mb-txt-8'], {scale:.7, transformOrigin:'center center'})
                      .to(['#id-savings-0 .mb-txt-5','#id-savings-0 .mb-txt-7','#id-savings-0 .mb-txt-8'], {duration:.2, scale:.6, transformOrigin:'center center'})
                  }}, 'step2-=2')
                 
    
                } else {
    
                  timelineBox
                    .to('.mb-txt-3', {duration:.33, y:-35, ease:'none'},'step2-=2')
                    .to(['#id-savings-0 .mb-txt-5','#id-savings-0 .mb-txt-6'], {duration:.33, scale:.3, y:-80, ease:'none'},'step2-=2')
                    .to(['#id-savings-0 .mb-txt-5','#id-savings-0 .mb-txt-6'], {duration:.33, y:-135, scale:.6, ease:'none', onComplete:() => {
                    const timeline = gsap.timeline();
                    timeline
                      .to(['#id-savings-0 .mb-txt-5','#id-savings-0 .mb-txt-6'], {scale:.7, transformOrigin:'center center'})
                      .to(['#id-savings-0 .mb-txt-5','#id-savings-0 .mb-txt-6'], {duration:.2, scale:.6, transformOrigin:'center center'})
                  }}, 'step2-=1.7')
                  
                  .to('.mb-disclosure', {duration:.33, autoAlpha:1})
                  
                }
              }}, 'stages')
          
      }
}

function animateBoxesMobile(item, burstTimeline, parentDiv) {
  let mb_Content_ConBtn = document.querySelectorAll(".mb_Content_ConBtn");
  let numberArray = ['1','2','3'];
  let containerArray = ['cloned0', 'cloned1','cloned2'];
  const timelineBox = gsap.timeline({
      onStart:() => {
         burstTimeline.pause();
      }
  });

//   // Gsap Plugin Registration
// gsap.registerPlugin(ScrollToPlugin);

    // mb_Content_BtnPulse.pause();
    gsap.to(mb_Content_ConBtn,{duration:.5,opacity:0,ease:'none'});
    if (numberArray.includes(item.dataset.number)) {
        //remove value from array
        numberArray = numberArray.filter(e => e !== item.dataset.number);
        containerArray = containerArray.filter(e => e !== parentDiv);
        // console.log(numberArray)
        numberArray.forEach((val) => {
            gsap.to(`.mb-box-${val}`, {duration:.5, autoAlpha:0})
        })
        // console.log(containerArray);
        containerArray.forEach((val) => {
          document.querySelector(`.${val}`).remove();
      })
        gsap.to(['.mb-txt-1', '.mb-txt-2'], {duration:.5, autoAlpha:0})

        function scrollDivToTarget(obj) {
          const targetElement = document.getElementById('mb-parking');
          const divToScroll = document.querySelector(obj);
          let targetScrollPosition;
       
          let offsetsTargetElement = targetElement.getBoundingClientRect();
          let offsetsDivToScroll = divToScroll.getBoundingClientRect();
          const adjustment = 30;
          // console.log('mb-parking', offsetsTargetElement)
          // console.log(obj, offsetsDivToScroll)

          targetScrollPosition = offsetsTargetElement.x - offsetsDivToScroll.x - ((offsetsDivToScroll.width - offsetsTargetElement.width) / 2) + adjustment;

          // console.log(`targetScrollPosition ${targetScrollPosition}`)

          return targetScrollPosition;
    
        }

        if(item.dataset.number === '1') {
            timelineBox
                .to('.mb-box-1', { duration: .5, scale:1.4, ease: "power2.inOut", x: scrollDivToTarget('.mb-box-1')}, 'step1')
                .to('.mb-box-row', {duration:.5, y:90, ease:'none'}, 'step1')
                .to('.mb-box-1', {duration:.5, y:-50, ease:'none'}, 'step1')
        }
        if(item.dataset.number === '2') {
            timelineBox
              .to('.mb-box-2', {duration:.5, scale:1.4, ease: "power2.inOut", x: scrollDivToTarget('.mb-box-2')}, 'step1')
                .to('.mb-box-row', {duration:.5, y:90, ease:'none'}, 'step1')
                .to('.mb-box-2', {duration:.5, y:-50, ease:'none'}, 'step1')
        } 
        if(item.dataset.number === '3') {
            timelineBox
                .to('.mb-box-3', {duration:.5, scale:1.4, ease: "power2.inOut", x: scrollDivToTarget( '.mb-box-3')}, 'step1')
                .to('.mb-box-row', {duration:.5, y:90, ease:'none'}, 'step1')
                .to('.mb-box-3', {duration:.5, y:-50, ease:'none'}, 'step1')
        }

        // sessionStorage.setItem("msdevice", item.dataset.number); 
        timelineBox
            .call( () => {
              AnimateConfetti.init();         
            })
            .set('.mb-stage-2', {display:'block'}, 'stages')
            .set('.mb-stage-3', {display:'block'}, 'stages')
            .to('.mb-txt-3', {duration:.5, autoAlpha:1, ease:'none', onStart:()=> {
              document.querySelector(`.mb-box-${item.dataset.number} .mb-box-back`).appendChild(document.querySelector('.mb-stage-3'));    
            }}, 'stages')
            .to(`.mb-box-${item.dataset.number} .mb-box-lid`, {duration:1, y:-750, onStart:() => {
                if (document.querySelector('.mb-5offorder#id-savings-0')) {
                  timelineBox.set(['#id-savings-0 .mb-txt-5','#id-savings-0 .mb-txt-7','#id-savings-0 .mb-txt-8'], {y:-100, scale:0, transformOrigin:'center center'}, '<=-1')
                  .to('#id-savings-0 .mb-txt-7', {duration:1, y:-240, scale:.7}, 'step2-=2')
                  .to('#id-savings-0 .mb-txt-8', {duration:1, y:-250, scale:.7}, 'step2-=2')
                  .to('#id-savings-0 .mb-txt-5', {duration:1, y:-210, scale:.7, onComplete:() => {
                    const timeline = gsap.timeline();
                    timeline
                      .to(['#id-savings-0 .mb-txt-5','#id-savings-0 .mb-txt-7','#id-savings-0 .mb-txt-8'], {scale:.8, transformOrigin:'center center'})
                      .to(['#id-savings-0 .mb-txt-5','#id-savings-0 .mb-txt-7','#id-savings-0 .mb-txt-8'], {duration:.2, scale:.7, transformOrigin:'center center'})
                  }}, 'step2-=2')

                } else {

                  timelineBox.set(['#id-savings-0 .mb-txt-5','#id-savings-0 .mb-txt-6', '#id-savings-0 .mb-disclosure'], {y:-100,scale:0, transformOrigin:'center center'}, '<=-1')
                  .to('#id-savings-0 .mb-txt-5', {duration:1, y:-230, scale:.7, onComplete:() => {
                    const timeline = gsap.timeline();
                    timeline
                      .to(['#id-savings-0 .mb-txt-5','#id-savings-0 .mb-txt-6'], {scale:.8, transformOrigin:'center center'})
                      .to(['#id-savings-0 .mb-txt-5','#id-savings-0 .mb-txt-6'], {duration:.2, scale:.7, transformOrigin:'center center'})
                  }}, 'step2-=2')
                 
                  .to('#id-savings-0 .mb-txt-6', {duration:1, y:-270, scale:.7}, 'step2-=2')
                  .to('#id-savings-0 .mb-disclosure', {duration:1, y:-280, scale:.7}, 'step2-=2')
                  // .add( () => {
                  //   gsap.set('.dot-container', {display:'none'});//remove confetti to prevent rendering issues on mobile
                  // }, 2)
                }
              

            }}, 'stages')
        
    }
}

function buttonHandling() {
  const mb_Content_CloseBtn = document.querySelector(".pkg_closeButton"),
      mb_Content_xBtn = document.querySelector(".mb-xButton");
  if(!!document.querySelector(".spectrumLightbox_content2 .pkg_closeButton")){				
    //Show lightbox button, and listener to close out the lightbox....
    mb_Content_CloseBtn.style.display = 'block';
   gsap.to('#mb_Content', {duration:.33, height:710});		
    mb_Content_xBtn.style.display = 'block';		
    mb_Content_CloseBtn.addEventListener('click', function actBtn(e){
      e.preventDefault();   
      // console.log("Continue Button clicked");
      onLoadLightbox_Hide();
    });		
    mb_Content_xBtn.addEventListener('click', function actBtn(e){
      e.preventDefault();   
      // console.log("Continue Button clicked");
      onLoadLightbox_Hide();
    });						
  }else{
    mb_Content_CloseBtn.style.display = 'none';
    mb_Content_xBtn.style.display = 'none';
  };
}
