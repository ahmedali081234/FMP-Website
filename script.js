let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(name, price, image) {
    const item = { name, price, image };
    cart.push(item);
    saveCart();
    alert(`${name} has been added to your cart!`);
}

function showCart() {
    if (cart.length === 0) {
        alert('Your cart is empty.');
    } else {
        let cartItems = 'Items in your cart:\n';
        cart.forEach((item, index) => {
            cartItems += `${index + 1}. ${item.name} - ${item.price}\n`;
        });
        alert(cartItems);
    }
}

function displayCart() {
    const cartItemsDiv = document.getElementById('cart-items');
    if (!cartItemsDiv) return;
    cartItemsDiv.innerHTML = '';
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p>Your cart is empty.</p>';
    } else {
        cart.forEach((item, index) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML = `
                <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px;">
                <div>
                    <h4>${item.name}</h4>
                    <p>${item.price}</p>
                </div>
                <button onclick="removeFromCart(${index})">Remove</button>
            `;
            cartItemsDiv.appendChild(itemDiv);
        });
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    displayCart();
}

function toggleMenu() {
    var menu = document.getElementById('nav-list') || document.querySelector('.navbar ul');
    if(!menu) return;
    menu.classList.toggle('show');
}

document.addEventListener('DOMContentLoaded', function() {
    var hamb = document.getElementById('hamburger');
    if(hamb){ hamb.addEventListener('click', toggleMenu); }

    function updateCartBadge(){
        var badge = document.getElementById('cart-badge');
        if(!badge) return;
        var count = cart.length || 0;
        badge.textContent = count;
        badge.style.display = count > 0 ? 'inline-block' : 'none';
    }
    updateCartBadge();
    const cartIcon = document.querySelector('.fa-cart-shopping');
    if (cartIcon) {
        cartIcon.addEventListener('click', function() {
            window.location.href = 'cart.html';
        });
    }

    if (document.getElementById('cart-items')) {
        displayCart();
        const closeCartBtn = document.getElementById('close-cart');
        if (closeCartBtn) {
            closeCartBtn.addEventListener('click', function() {
                window.location.href = 'home.html'; // Or back to previous page
            });
        }
    }

    var originalAdd = window.addToCart;
    window.addToCart = function(name, price, image){
        originalAdd(name, price, image);
        updateCartBadge();
    };

    const navbarLinks = document.querySelectorAll('.navbar ul li a');
    navbarLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            const href = this.getAttribute('href');
            if (href && href !== '#') {
                window.location.href = href;
            }
        });
    });

    const cards = document.querySelectorAll('.product-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    });

    cards.forEach(card => {
        observer.observe(card);
    });
});
