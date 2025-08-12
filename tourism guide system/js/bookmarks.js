document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    const emptyBookmarks = document.getElementById('emptyBookmarks');
    const bookmarksList = document.getElementById('bookmarksList');

    // Sidebar toggle for mobile
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    // Sample bookmark data (in a real app, this would come from a backend or user input)
    const initialBookmarks = [
        {
            id: 1,
            name: 'Paris, France',
            description: 'The city of love with iconic landmarks like the Eiffel Tower and Louvre Museum.',
            image: 'images/paris.jpg',
            rating: 4.8,
            cost: '$$$'
        },
        {
            id: 2,
            name: 'Tokyo, Japan',
            description: 'A vibrant mix of traditional culture and cutting-edge technology.',
            image: 'images/tokyo.jpg',
            rating: 4.9,
            cost: '$$$$'
        }
    ];

    // Load bookmarks from localStorage or use initial data
    let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || initialBookmarks;

    // Function to save bookmarks to localStorage
    function saveBookmarks() {
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    }

    // Function to render bookmarks
    function renderBookmarks() {
        bookmarksList.innerHTML = '';
        if (bookmarks.length === 0) {
            emptyBookmarks.style.display = 'block';
            bookmarksList.style.display = 'none';
        } else {
            emptyBookmarks.style.display = 'none';
            bookmarksList.style.display = 'grid';
            bookmarks.forEach(bookmark => {
                const bookmarkCard = document.createElement('div');
                bookmarkCard.classList.add('bookmark-card');
                bookmarkCard.innerHTML = `
                    <img src="${bookmark.image}" alt="${bookmark.name}">
                    <div class="bookmark-info">
                        <h2>${bookmark.name}</h2>
                        <p>${bookmark.description}</p>
                        <div class="bookmark-meta">
                            <span><i class="fas fa-star"></i> ${bookmark.rating}</span>
                            <span><i class="fas fa-dollar-sign"></i> ${bookmark.cost}</span>
                            <span class="remove-bookmark" data-id="${bookmark.id}"><i class="fas fa-trash"></i> Remove</span>
                        </div>
                        <a href="#" class="btn">Explore</a>
                    </div>
                `;
                bookmarksList.appendChild(bookmarkCard);
            });
        }
    }

    // Initial render
    renderBookmarks();

    // Handle bookmark removal
    bookmarksList.addEventListener('click', (e) => {
        if (e.target.closest('.remove-bookmark')) {
            const id = parseInt(e.target.closest('.remove-bookmark').dataset.id);
            bookmarks = bookmarks.filter(bookmark => bookmark.id !== id);
            saveBookmarks();
            renderBookmarks();
        }
    });
});