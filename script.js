
// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Back to Top Functionality
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Change cursor to pointer for better UX
        backToTopBtn.style.cursor = 'pointer';
    }

    // 2. Add to Cart Functionality
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const cartCountElement = document.getElementById('cart-count');
    let cartCount = 0;

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            cartCount++;
            cartCountElement.innerText = cartCount;
            
            // Subtle animation feedback
            btn.innerText = 'Added!';
            btn.style.backgroundColor = '#232f3e';
            btn.style.color = 'white';
            
            setTimeout(() => {
                btn.innerText = 'Add to Cart';
                btn.style.backgroundColor = '#ffd814';
                btn.style.color = 'black';
            }, 1000);
        });
    });

    // 3. Search Alert Simulation
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.querySelector('.search-input');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                alert(`Searching for: ${query}\n(This is a demo search functionality)`);
            } else {
                alert('Please enter a search term');
            }
        });
    }

    // 4. Update Delivery Location (Demo)
    const navAddress = document.querySelector('.nav-address');
    const locationText = document.querySelector('.second-add');
    
    if (navAddress) {
        navAddress.style.cursor = 'pointer';
        navAddress.addEventListener('click', () => {
            const newLocation = prompt('Enter your delivery country/city:', locationText.innerText);
            if (newLocation) {
                locationText.innerText = newLocation;
            }
        });
    }

    // 5. Sticky Header Effect on Scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.opacity = '0.95';
        } else {
            header.style.opacity = '1';
        }
    });

    console.log('Amazon Clone JS loaded successfully!');
});
