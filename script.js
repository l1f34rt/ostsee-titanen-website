
const cards = document.querySelectorAll(".player-card,.creator-card")

cards.forEach(card=>{
card.addEventListener("mouseenter",()=>{
card.style.boxShadow="0 0 25px #00eaff"
})
card.addEventListener("mouseleave",()=>{
card.style.boxShadow="none"
})
})
