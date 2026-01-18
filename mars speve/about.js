let getUser = JSON.parse(localStorage.getItem('studets'))
let avatar = document.querySelector('.avatar')
let stars = document.querySelector('.stars')
stars.textContent = getUser.stars
avatar.src = getUser.img
console.log(getUser);
