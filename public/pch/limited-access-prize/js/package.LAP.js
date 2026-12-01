// Limited Access Prize Package - Pkg Desktop JS by MCL - Jan 2023

Countdown = {
  init: function (el) {
    var self = this
    self.options = {
      // 'timeStamp': new Date(SERVER_DATETIME).getTime(),
      timeStamp: new Date().getTime(),
      counter: 0,
      currentTime: 0,
    }
    self.setClock(el)
  },

  setClock: function (el) {
    let self = this
    let clock = setInterval(function () {
      self.setTime(el)
    }, 1000)

    self.clock = clock
    self.setTime(el)
  },

  setTime: function (el) {
    let self = this
    let gapTime
    let hoursGap = el.querySelectorAll('.lap-hours')[0]
    let minutesGap = el.querySelectorAll('.lap-minutes')[0]
    let secondsGap = el.querySelectorAll('.lap-seconds')[0]
    // var endTime = new Date(2020, (3 - 1), (12), 23, 59, 0, 0); //3/12/2023 at 11:59pm - remember Months are zero based.
    let endTime = new Date(
      ShowPreClick.dateArray[2],
      ShowPreClick.dateArray[0] - 1,
      ShowPreClick.dateArray[1],
      23,
      59,
      0,
      0
    ) //3/12/2023 at 11:59pm - remember Months are zero based.
    let setSingleDigits = function (val) {
      var formatVal = val < 10 ? '0' + val : val.toString()
      return formatVal
    }

    endTime = endTime.getTime()

    self.options.currentTime =
      self.options.counter === 0
        ? self.options.timeStamp
        : self.options.currentTime + 1000

    gapTime = parseInt(endTime) - parseInt(self.options.currentTime)

    if (gapTime < 0) {
      clearInterval(self.clock) // stop the clock

      hoursGap.innerHTML =
        '<span data-hours-0=0></span><span data-hours-0=0></span>'
      minutesGap.innerHTML =
        '<span data-minutes-0=0></span><span data-minutes-0=0></span>'
      secondsGap.innerHTML =
        '<span data-seconds-0=0></span><span data-seconds-0=0></span>'
    } else {
      let msPerDay = 24 * 60 * 60 * 1000
      let msPerHour = 60 * 60 * 1000
      let msPerMinute = 60 * 1000
      let msPerSecond = 1000
      let days = Math.floor(gapTime / msPerDay)
      let hours = Math.floor((gapTime % msPerDay) / msPerHour)
      let minutes = Math.floor((gapTime % msPerHour) / msPerMinute)
      let seconds = Math.floor((gapTime % msPerMinute) / msPerSecond)
      let hoursSpread = ''
      let minutesSpread = ''
      let secondsSpread = ''
      // console.log(days);
      hours = hours + days * 24
      hours = hours.toString()
      minutes = minutes.toString()
      seconds = seconds.toString()

      // for (var x = 0; x < hours.length; x++) {
      // 	hoursSpread += `<span data-hours-${hours.charAt(x)}=${hours.charAt(x)}></span>`;
      // }
      // for (var y = 0; y < minutes.length; y++) {
      // if (minutes.length === 1) {
      // 	minutesSpread += `<span data-minutes-0=0></span><span data-minutes-${minutes.charAt(y)}=${minutes.charAt(y)}></span>`;
      // } else {
      // 	minutesSpread += `<span data-minutes-${minutes.charAt(y)}=${minutes.charAt(y)}></span>`;
      // }
      // }
      Array.prototype.forEach.call(hours, (hour) => {
        if (hours.length === 1) {
          hoursSpread += `<span data-hours-0=0></span><span data-hours-${hour}=${hour}></span>`
        } else {
          if (hours.length === 2) {
            document
              .querySelectorAll('.lap-hours')[0]
              .classList.add('lap-hours-2-digits')
          }
          hoursSpread += `<span data-hours-${hour}=${hour}></span>`
        }
      })
      Array.prototype.forEach.call(minutes, (minute) => {
        if (minutes.length === 1) {
          minutesSpread += `<span data-minutes-0=0></span><span data-minutes-${minute}=${minute}></span>`
        } else {
          minutesSpread += `<span data-minutes-${minute}=${minute}></span>`
        }
      })
      Array.prototype.forEach.call(seconds, (second) => {
        if (seconds.length === 1) {
          secondsSpread += `<span data-seconds-0=0></span><span data-seconds-${second}=${second}></span>`
        } else {
          secondsSpread += `<span data-seconds-${second}=${second}></span>`
        }
      })

      hoursGap.innerHTML = hoursSpread
      minutesGap.innerHTML = minutesSpread
      secondsGap.innerHTML = secondsSpread
    }

    self.options.counter = self.options.counter + 1
  },
}

var ShowPreClick = {
  init() {
    gsap.to('#LAP-contest-section', {
      delay: 0.5,
      duration: 0.5,
      autoAlpha: 1,
      onComplete: () => {
        ShowPreClick.animateContest()
      },
    })

    // const date = spectrumContest[0][0].deadline;
    // ShowPreClick.dateArray = date.split("/");

    const deadline = new Date(new Date().getTime() + 1 * 86400000) // increment 1 day
    ShowPreClick.dateArray = [
      deadline.getMonth() + 1,
      deadline.getDate(),
      deadline.getFullYear(),
    ]

    Countdown.init(document.querySelector('#lap-countdown'))
  },

  animateContest() {
    let copySplit = SplitText.create(document.querySelector('.lap-txt-1'), {
      type: 'chars',
    }) //to inject divs in HTML

    const tlContest = gsap.timeline({
      defaults: {
        duration: 0.33,
        ease: Sine.easeInOut,
      },
      onComplete: () => {},
    })

    tlContest
      .set('.lap-txt-1', { visibility: 'visible' })
      .from(copySplit.chars, {
        duration: 0.02,
        opacity: 0,
        ease: 'Sine.inOut',
        stagger: 0.01,
      })
      .set('#lap-countdown', {
        visibility: 'visible',
        scale: 0,
        transformOrigin: 'center center',
        ease: Quad.easeInOut,
      })
      .to('#lap-countdown', { scale: 1 })
      .set('.lap-txt-2', { y: -100, visibility: 'visible' })
      .to('.lap-txt-2', { y: 0 })
      .set(['.lap-txt-3', '.lap-txt-4', '.lap-txt-5'], {
        visibility: 'visible',
        scale: 2,
      })
      .to(['.lap-txt-3', '.lap-txt-4', '.lap-txt-5'], {
        duration: 0.25,
        scale: 1,
        ease: 'expoScale(25, 1, back.out(.5))',
        onStart: () => {
          document.querySelector('#lap-video').play()
        },
      })
      .set('.lap-button', {
        visibility: 'visible',
        scale: 0,
        transformOrigin: 'center center',
      })
      .to('.lap-button', {
        scale: 1,
        ease: 'none',
        onComplete: () => {
          gsap.to(document.querySelectorAll('.lap-button'), {
            duration: 0.75,
            scale: 0.9,
            yoyo: true,
            ease: Power0.easeNone,
            repeat: -1,
          })
        },
      })
      .to('.lap-txt-6', { autoAlpha: 1 })
      .set(
        ['.lap-txt-7', '.lap-txt-8'],
        {
          y: -500,
          scale: 3,
          transformOrigin: 'center center',
          visibility: 'visible',
        },
        'step1'
      )
      .set(
        ['.lap-left-frame', '.lap-right-frame'],
        { visibility: 'visible' },
        'step1'
      )
      .to(
        ['.lap-txt-7', '.lap-txt-8'],
        {
          duration: 0.33,
          scale: 1,
          y: 0,
          ease: 'expoScale(25, 1, back.out(.5))',
        },
        'step2'
      )
      .fromTo(
        ['.lap-left-frame-svg', '.lap-right-frame-svg'],
        { drawSVG: '0%', transformOrigin: 'center center' },
        { duration: 1.5, drawSVG: '100%' },
        'step2'
      )

    setTimeout(function () {
      document
        .querySelector('#LAP-contest-section')
        .setAttribute('role', 'alert')
    }, 3000)
  },
}

var ShowPostClick = {
  init() {
    gsap.registerPlugin(ScrollTrigger)
    ShowPostClick.displayOb()
  },

  displayProducts() {
    ShowPostClick.TLproducts = gsap.timeline()
    ShowPostClick.TLproducts.set('#multipageWrap', {
      display: 'block',
      opacity: 0,
    }).to('#multipageWrap', {
      duration: 0.5,
      opacity: 1,
      onComplete: () => {
        if (window.mpLoad) mpLoad()
        gsap.to('.disclaimer', {
          duration: 0.5,
          display: 'block',
          backgroundColor: 'transparent',
        })

        // setTimeout(() => {
        ScrollTrigger.create({
          trigger: '#lap-fixed-banner-container',
          start: 'top top',
          end: 'max',
          pin: true,
          pinSpacing: false,
          // onToggle: self => console.log("toggled, isActive:", self.isActive),
          toggleClass: {
            targets: '#lap-fixed-banner-container',
            className: 'lapActive',
          },
          id: 'lapFixedBanner',
          scrub: 1,
        })
        // }, 1000);
      },
    })
  },
  hideOB() {
    gsap.set(['#LAP-contest-section', '#LAP-ob-section'], { display: 'none' })
    gsap.set('#package-order_section', {
      display: 'block',
      visibility: 'visible',
    })
    gsap.set(['#multipageWrap'], { marginTop: 0, paddingTop: '100px' })
    setTimeout(function () {
      gsap.set(['#multipageWrap', '.disclaimer'], { display: 'block' })
      if (window.mpLoad) mpLoad()
    }, 500)
  },

  continueShopping() {
    //ACCESSIBILITY
    document.querySelector('#ally-skip-link').setAttribute('aria-hidden', true)
    document.querySelector('#ally-skip-link').style.display = 'none'
    document
      .querySelector('#ally-skip-link-post')
      .setAttribute('aria-hidden', false)
    document.querySelector('#ally-skip-link-post').style.display = 'block'
    ShowPostClick.displayOb()
    ShowPostClick.tlObSection.progress(1)
    ShowPostClick.displayProducts()
  },

  displayOb() {
    ShowPostClick.tlObSection = gsap.timeline({
      defaults: {
        duration: 0.33,
        ease: Sine.easeInOut,
      },
      onComplete: () => {
        ShowPostClick.displayProducts()
      },
    })

    ShowPostClick.tlObSection
      .set('#package-order_section', { display: 'block' })
      .to('#package-order_section', {
        duration: 0.33,
        autoAlpha: 1,
        ease: 'none',
        onComplete: () => {
          gsap.set('#LAP-contest-section', { display: 'none' })
        },
      })
      .set('.lap-txt-12', { delay: 0.33, visibility: 'visible', y: -100 })
      .to('.lap-txt-12', { y: 0, ease: 'none' })
      .set('.lap-options-panel', {
        delay: 0.33,
        visibility: 'visible',
        y: -100,
      })
      .to('.lap-options-panel', {
        y: 0,
        ease: 'none',
        onComplete: () => {
          const tlYes = gsap.timeline({ repeat: -1, repeatDelay: 5 })
          tlYes.to('.lap-yes-option', {
            duration: 1,
            scale: 0.5,
            transformOrigin: 'center center',
            ease: 'none',
            yoyo: true,
            repeat: 7,
          })

          gsap.to('.lap-no-option-circles-inner', {
            duration: 2,
            rotation: '+=360',
            ease: 'none',
            repeat: -1,
          })
          gsap.to('.lap-no-option-circles-outer', {
            duration: 2,
            rotation: '-=360',
            ease: 'none',
            repeat: -1,
          })
          gsap.to('.lap-yes-option-circles-inner', {
            duration: 2,
            rotation: '-=360',
            ease: 'none',
            repeat: -1,
          })
          gsap.to('.lap-yes-option-circles-outer', {
            duration: 2,
            rotation: '+=360',
            ease: 'none',
            repeat: -1,
          })
        },
      })
      .set('.lap-txt-15', { visibility: 'visible', y: -100 })
      .to('.lap-txt-15', { y: 0, ease: 'none' })
      .set(['.lap-left-ob-frame', '.lap-right-ob-frame'], {
        visibility: 'visible',
      })
      .fromTo(
        ['.lap-left-ob-frame-svg', '.lap-right-ob-frame-svg'],
        { drawSVG: '0%', transformOrigin: 'center center' },
        { duration: 1.5, drawSVG: '100%' }
      )
      .to('#lap-segment-2', { autoAlpha: 1 }, 'step1')
      .to('#lap-segment-2 .lap-checkmark', { scale: 1, ease: 'none' }, 'step1')
      .to('#lap-segment-3', { autoAlpha: 1 }, 'step1+=.33')
      .to(
        '#lap-segment-3 .lap-checkmark',
        { scale: 1, ease: 'none' },
        'step1+=.33'
      )
      .to('#lap-segment-4', { autoAlpha: 1 }, 'step1+=.66')
      .to(
        '#lap-segment-4 .lap-checkmark',
        { scale: 1, ease: 'none' },
        'step1+=.66'
      )
      .set('.lap-txt-17', { visibility: 'visible', y: -100 })
      .to('.lap-txt-17', { y: 0, ease: 'none' })
      .set('.lap-fixed-banner', { y: -200, visibility: 'visible' })
      .to('.lap-fixed-banner', { duration: 0.33, y: 0, ease: 'none' })

    setTimeout(function () {
      document.querySelector('#LAP-ob-section').setAttribute('role', 'alert')
    }, 2500)
  },
}

//on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  //ACCESSIBILITY
  var skipLinks = document.querySelectorAll('.ally-skip-links')
  // document.querySelectorAll('.lapObPostClick').forEach(item => {});
  for (var i = 0; i < skipLinks.length; i++) {
    document
      .querySelectorAll('.ally-skip-links')
      [i].addEventListener('click', function (event) {
        var id = this.getElementsByTagName('a')[0].getAttribute('href')
        event.preventDefault()
        document.querySelector(id).scrollIntoView({
          behavior: 'smooth',
        })
        document.querySelector('#LAP-contest-section').removeAttribute('role')
        document.querySelector(id).setAttribute('tabindex', -1)
        document.querySelector(id).focus()
        document.querySelector(id).onblur = function () {
          this.removeAttribute('tabindex')
        }
        document.querySelector(id).onfocusout = function () {
          this.removeAttribute('tabindex')
        }
      })
  }

  ShowPreClick.init()

  document.querySelectorAll('.lap-button').forEach((item) => {
    item.addEventListener('click', (event) => {
      event.preventDefault()
      item.style.cursor = 'default'
      window.scrollTo({ top: 0, behavior: 'smooth' })
      ShowPostClick.init()
    })
  })

  document.querySelector('#copyright').innerHTML = new Date().getFullYear()
})
