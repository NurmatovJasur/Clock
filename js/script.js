const secondsArrow = document.querySelector('.s')
const minuteArrow = document.querySelector('.m') 
const hoursArrow = document.querySelector('.h') 
const hoursBlock = document.querySelector('.hours')
const minutesBlock = document.querySelector('.minutes')



function clock(){
let time = new Date()
let s = time.getSeconds() * 6
let m = time.getMinutes() * 6
let h = time.getHours() * 30

secondsArrow.style.transform = `rotate(${s}deg)`
minuteArrow.style.transform = `rotate(${m}deg)`
hoursArrow.style.transform = `rotate(${h}deg)`


hoursBlock.innerHTML = time.getHours() < 10 ? '0' + time.getHours() : time.getHours()
minutesBlock.innerHTML = time.getMinutes() < 10 ? '0' + time.getMinutes() : time.getMinutes()

setTimeout(() => clock() , 1000)
}
clock()


const tabsItems = document.querySelectorAll('.tabsItem')
const contentItem = document.querySelectorAll('.tabsContentItem')
for(let i = 0; i < tabsItems.length; i++){
    tabsItems[i].addEventListener('click', (event) => {
        event.preventDefault()

        for(let j = 0; j < contentItem.length; j++){
            tabsItems[j].classList.remove('active')
            contentItem[j].classList.remove('active')
        }

        tabsItems[i].classList.add('active')
        contentItem[i].classList.add('active')
    })
}


let stopWatchBtn = document.querySelector(".stopwatch__btn");
let stopWatchH = document.querySelector(".stopwatch__hours");
let stopWatchM = document.querySelector(".stopwatch__minutes");
let stopWatchS = document.querySelector(".stopwatch__seconds");
let indicator = document.querySelector(".tabsLink__span");
let intervalId = null;
let counter = 0



stopWatchBtn.addEventListener("click", function () {
    if (this.innerHTML.trim() === "start") {
      this.innerHTML = "stop";
      indicator.classList.add("active");
      intervalId = setInterval(stopWatch, 1000)
    } else if (this.innerHTML === "stop") {
      this.innerHTML = "clear";
      indicator.classList.remove("active");
      indicator.classList.add("active_clear");
      clearInterval(intervalId)
    } else {
      this.innerHTML = "start";
      indicator.classList.remove("active_clear");
      stopWatchS.innerHTML = 0
      stopWatchM.innerHTML = 0
      stopWatchH.innerHTML = 0
    }
  });

  function stopWatch () {
    if (counter === 59) {
      if (stopWatchM.innerHTML < 59) {
        stopWatchM.innerHTML++
      } else if (stopWatchH.innerHTML < 24) {
        stopWatchH.innerHTML++
        stopWatchM.innerHTML = 0
      }
      counter = 0
    } else {
      counter++
      stopWatchS.innerHTML = counter
    }
  }

