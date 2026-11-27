function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}


function searchProducts(query){
     console.log("searching for:",query)
}

const search = debounce(searchProducts,1000)

console.log("User starts typing...");

search("c");

setTimeout(() => search("ca"), 200);
setTimeout(() => search("cat"), 400);
setTimeout(() => search("cats"), 600);