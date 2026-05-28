import { menuArray } from './data.js'

const orderList = []

document.addEventListener("click", function(e) {
    if (e.target.dataset.id) {
        addOrder(e.target.dataset.id)
    } else if (e.target.dataset.remove) {
        console.log(e)
        removeOrder(e.target.dataset.remove)
    }
})

function renderMenu() {
    let menuList = []

    menuArray.forEach(item => {
        menuList += `
                        <div class="menu-item">
                            <div class="emoji">
                                <h3 class="item-emoji" id="item-emoji">${item.emoji}</h3>
                            </div>
                            <div class="item" id="item">
                                <h3 class="item-name" id="item-name">${item.name}</h3>
                                <p class="item-ingredients">${item.ingredients}</p>
                                <h3 class="item-price" id="item-price">£${item.price}</h3>
                            </div>
                            <div class="menu-btn">
                                <button class="add-item-btn" id="menu-btn" data-id="${item.id}" type="button">+</button>
                            </div>
                        </div>
                    `
    })
    return menuList
}

function addOrder(itemId) {
    const orderItem = menuArray.filter((item) => {
        return item.id === Number(itemId)
    })[0]
    
    orderList.push(orderItem)
    renderOrder()
    renderTotal()
}


function renderOrder() { 
    // document.getElementById("order-container").classList.add("display")
    // document.getElementById("order-container").classList.remove("hidden")
    document.getElementById("order-items").innerHTML = orderList.map(item => {
        return ` 
                    <div class="order-item" id="order-item">
                        <h3 id="order-name">${item.name}</h3>
                        <h4 id="remove-btn" data-remove="${orderList.indexOf(item)}">remove</h4>
                        <h4 id="order-price">£${item.price}</h4>
                    </div>
                `
    }).join("")
}

function renderTotal() {
    const orderTotal = orderList.reduce((acc, currentValue) => {
        return acc + currentValue.price
    }, 0)
    document.getElementById("order-total").innerHTML = 
    `
        <h3 class="total-text">Total Price:</h3>
        <h4 class="total-price">£${orderTotal}</h4>
    ` 
    console.log(orderTotal)
}

function removeOrder(item) {
    orderList.splice(item, 1)
    // if (orderList.length < 1) {
    //     document.getElementById("order-container").classList.add("display")
    //     document.getElementById("order-container").classList.remove("hidden")
    renderOrder()
    renderTotal()
}


function render() {
    document.getElementById("menu").innerHTML = renderMenu()
}

render()