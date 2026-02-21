const newjoke = document.querySelector("#btn1")
const reveal = document.querySelector("#btn2")
const jokeplace = document.querySelector("#joke")
const punchplace = document.querySelector("#punch1")
const count1 = document.querySelector("#cnt2")
let jokes = ""
let punch = ""
let counts = 100

async function GetJoke() {
    const response = await fetch('https://official-joke-api.appspot.com/random_joke');
    const data = await response.json();
    jokes = data.setup
    punch = data.punchline
}


newjoke.addEventListener("click", async function(){
    jokeplace.classList.remove("animatsioon")
    jokeplace.style.fontSize = "13px"
     punchplace.style.filter = "blur(4px)"
    await GetJoke()
    jokeplace.textContent = jokes
    punchplace.textContent = punch
    jokeplace.classList.add("animatsioon")
    jokeplace.style.fontSize = "20px"
    counts = counts - 1
    count1.textContent = counts + " Jokes more"
    if (counts === 0) {
        count1.textContent = "Might be over"
    }
})

reveal.addEventListener("click", function(){
    punchplace.style.filter = "blur(0px)"
})