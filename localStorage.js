
function setInLocalStorage ( key , value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getFromLocalStorage (key) {
    JSON.parse(localStorage.getItem(key));
}

