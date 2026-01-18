let getCard = async () => {

    try {
        let res = await fetch('http://localhost:3002/carts')
        let data = await res.json()
        let wrapper = document.querySelector('.main-wrapper')
        function renderCard(card) {
            card.forEach((e, index, arr) => {
                console.log();
                let div = document.createElement('div')
                div.classList = 'card'
                div.innerHTML = `
                <img src=${e.products[0].thumbnail} alt="">
                <span>${e.products[0].price} $</span>
                <h2>${e.products[0].title}</h2>
                `
                wrapper.append(div)
            })
        }
        renderCard(data)

    } catch (err) {
        console.log(err);
    } finally {
        console.log('db.json file read');

    }

}

getCard()

