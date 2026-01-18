let getCard = async () => {

    try {
        let res = await fetch('http://localhost:3001/carts')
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
                console.log(res);

            })
        }
        renderCard(data)

    } catch (err) {
        console.log(err);
    } finally {
        console.log('db.json file read');

    }
    var swiper = new Swiper(".mySwiper", {
        cssMode: true,
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        pagination: {
          el: ".swiper-pagination",
        },
        mousewheel: true,
        keyboard: true,
      });
    
      src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"
        var swiper = new Swiper(".mySwiper", {
          cssMode: true,
          navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          },
          pagination: {
            el: ".swiper-pagination",
          },
          mousewheel: true,
          keyboard: true,
        });
}

getCard()


