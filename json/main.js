let input = document.querySelector('#input');
let searchbtn = document.querySelector('#searchbtn')
let rusult = document.querySelector('#result')




function renderusers(users) {
    rusult.innerHTML = ``;
    users.forEach(user => {
    let userdiv = document.createElement('div')
    userdiv.innerHTML = `
    <h2> ${user.firsname} + " " + ${user.lastname}</
     <p>Email: ${user.email}</p>
    <p>Phone: ${user.phone}</p>
    <p>PHONE: ${user.address.address}</p>
    `;
    
    result.appendChild(userdiv);
    });
    function searchUsers(users , query) {
        user.firsname.toLower
    }
    
}
fetch("https:")