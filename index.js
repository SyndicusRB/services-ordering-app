import { menuArray } from './data.js'

const orderList = []

document.addEventListener("click", function(e) {
    if (e.target.dataset.id) {
        addOrder(e.target.dataset.id)
    } else if (e.target.dataset.remove) {
        removeOrder(e.target.dataset.remove)
    } else if (e.target.id === "order-btn") {
        renderPaymentModal()
    } else if (e.target.id === "modal-close-btn") {
        closePaymentModal()
    } else if (e.target.id === "pay-btn") {
        processPayment()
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
    if (orderList.length === 1) {
        document.getElementById("order-container").style.display = "inline"
    }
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
}

function removeOrder(item) {
    orderList.splice(item, 1)
    if (orderList.length === 0) {
        document.getElementById("order-container").style.display = "none"
    }
    renderOrder()
    renderTotal()
}

function renderPaymentModal() {
    modal.style.display = "inline"
}

function closePaymentModal() {
    modal.style.display = "none"
}

function processPayment() {
    if (document.getElementById("form-name").value &&
        document.getElementById("form-card").value &&
        document.getElementById("form-cvv").value) {
    
        const payerFirstName = document.getElementById("form-name").value.split(" ").splice(0, 1).toString()
        document.getElementById("form-name").value = ""
        document.getElementById("form-card").value = ""
        document.getElementById("form-cvv").value = ""
        document.getElementById("pay-btn").innerHTML = `<img src="images/loading-icon.svg" class="loading">`
        setTimeout(() => {
            modal.style.display = "none"
            window.scrollTo(0, document.body.scrollHeight)
            const paymentSuccessfulText = document.getElementById("order-container")
            paymentSuccessfulText.innerHTML = `
                <div class="order-message">
                    <h3>Thanks, ${payerFirstName}! Your order is on its way!</h3>
                </div>
                `
        }, 2000)
        setTimeout(() => window.location.reload(), 5000)
        
    }
}

function render() {
    document.getElementById("menu").innerHTML = renderMenu()
}

render()