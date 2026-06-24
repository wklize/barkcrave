# BarkCrave 🐾

BarkCrave is a small e-commerce web app for a fictional company that sells
human-grade, all-natural dog treats. It is a lightweight Node.js + Express
backend serving a JSON API plus a static storefront.

This repository is intended as a sample/demo codebase.

## What's inside

```
barkcrave/
├── README.md             # You are here
├── package.json          # Dependencies and scripts
├── .gitignore
├── server.js             # App entry point — starts the Express server
├── src/
│   ├── data/
│   │   └── products.js   # In-memory product catalog (the dog treats)
│   ├── routes/
│   │   ├── products.js   # GET endpoints for the catalog
│   │   └── orders.js     # Create + look up orders
│   └── lib/
│       └── cart.js       # Cart total + discount logic
└── public/
    ├── index.html        # Storefront page
    ├── styles.css        # Storefront styles
    └── app.js            # Fetches the API and renders products
```

## Running it locally

```bash
npm install
npm start
```

Then open http://localhost:3000 in your browser.

## API

| Method | Path                | Description                          |
|--------|---------------------|--------------------------------------|
| GET    | `/api/products`     | List all products                    |
| GET    | `/api/products/:id` | Get a single product by id           |
| POST   | `/api/orders`       | Create an order (`{ items: [...] }`) |
| GET    | `/api/orders/:id`   | Look up an order by id               |

## License

MIT — sample project, use freely.
