# FreshCart — Grocery Store Website

A responsive grocery e-commerce front-end built with plain HTML, CSS and JavaScript.
Part of my web development portfolio practice projects.

**Live demo:** https://rayhanislam09ri.github.io/freshcart-grocery-store/
**Admin panel:** https://rayhanislam09ri.github.io/freshcart-grocery-store/admin.html

## Features

- Sticky header with mobile menu, SEO meta tags, OpenGraph and favicon
- Accessibility: skip link, visible focus states, reduced-motion support
- Hero section with store stats
- Category filter (vegetables, fruits, rice & oil, dairy, snacks, household)
- Live product search and sort (price, name, rating)
- Product cards with star ratings, discount badges and stock status
  (in stock / low stock / out of stock)
- Wishlist hearts, saved in `localStorage`
- Working cart drawer with quantity + / −, saved in `localStorage`
- Promo code **FRESH15** — 15% off orders over ৳1,000
- Free-delivery progress bar (free delivery on orders of ৳1,500+,
  otherwise ৳60 delivery charge)
- Checkout form modal with Bangladeshi mobile number validation
- Orders saved with a generated order ID (e.g. `FC-XXXXXX`) and a
  success summary
- Delivery information, customer testimonials and FAQ accordion sections
- Newsletter signup with email validation
- **AI Assistant chatbot** — answers product price, delivery, offer and
  ordering questions in Bangla and English, with quick-question buttons
- **Admin panel** (`admin.html`) — dashboard stats (orders, revenue, cart,
  wishlist, subscribers), order list and product list, all read from
  `localStorage`
- Fully responsive layout for phone and desktop

## Tech used

- HTML5 (semantic sections)
- CSS3 (grid, flexbox, media queries)
- JavaScript (DOM rendering, filter/sort, cart state with Map,
  `localStorage` persistence, form validation, rule-based chatbot)

## How to run

Open `index.html` in any browser. No build step needed.
Open `admin.html` to see orders placed in the same browser.

## Author

Rayhan Islam — BSc CSE student, Uttara University.
Learning web development: HTML, CSS, JavaScript, Tailwind, React.
GitHub: https://github.com/rayhanislam09ri
