// debouncing - run only after certain delay 
// throttling - run only after specific time 

function debounce(func,delay){
    let timeoutId;
    return function(){
        clearTimeout(timeoutId);
        timeoutId = setTimeout(()=>{
            func()
        },delay)
    }
}

function sayHello(){
console.log("Hello")
}

const debounceHello = debounce(sayHello,1000)

window.addEventListener("resize", debounceHello);


throttle 

function throttle(func, delay) {
  let canRun = true;

  return function () {
    if (!canRun) return;

    canRun = false;

    func();

    setTimeout(() => {
      canRun = true;
    }, delay);
  };
}

function handleScroll() {
  console.log("Scrolling...");
}

const throttledScroll = throttle(handleScroll, 1000);

window.addEventListener("scroll", throttledScroll);