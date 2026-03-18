Order Management Dashboard

The Order Management Dashboard is a small frontend application that allows users to track and manage shipping orders for a fictional logistics company. It is based on React with TypeScript, and react router.

The application provides two main views:

Dashboard – displays aggregated statistics about all orders.
Order Overview – allows users to create, update, and delete orders.

The application does not use a backend. All data is stored locally using browser localStorage. The global order state is managed through a React Context. Whenever the order state changes, it is automatically synchronized with localStorage. If the localStorage data is corupted, the application falls back to an empty order list. There is a basic validation, all fields are required and only digits can be inputed as price.


Data Model

Each order contains the following fields:

id – unique identifier (uuid v4)
destinationCountry – country where the order is shipped
shippingDate – planned shipping date
price – shipping cost (simple number, without currency)

Example:

{
  "id": "a1b2c3",
  "destinationCountry": "Germany",
  "shippingDate": "2026-03-15",
  "price": 120
}