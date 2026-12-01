# Week 1 Reflection

Answer each question in 1–3 sentences, in your own words.

## 1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

In imperative UI, we tell the browser step by step on how to create and update the page. While in React, we describe what the UI should look like based on the data or state, and React will handle the updates.

## 2. Why must a component name start with a capital letter?

A component name must start with a capital letter so React can recognise it as a custom component instead of a normal HTML element. For example, Welcome is handled as a React component, while div is handled as an HTML element.

## 3. What does a fragment <>...</> do, and why not just use a `<div>`?

A fragment <>...</> allows us to return multiple elements as one group without adding an extra element to the page. It can be used instead of a `<div>` when we only need to group elements.

## 4. Name one benefit of splitting the UI into small components.

One benefit is that components can be reused in different parts of the application. So, this can reduces repeated code and makes the UI easier to manage.

# Week 6 Reflection

## 1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

When I click the Place order button, the `CartPage` calls the `placeOrders()` function from `src/services/orders.js`. The function groups the cart items according to their vendor IDs, so each vendor gets a separate order. It then uses `writeBatch()` and `batch.set()` to create the order documents in the Firestore `orders` collection, including the student details, items, total, pickup time, status and `serverTimestamp()`. After all orders are prepared, `batch.commit()` saves them to Firestore. Once the operation is successful, `CartPage` calls `clearCart()` and navigates to the Orders page. The `useMyOrders()` hook listens for changes using `onSnapshot()`, and its callback updates the orders state automatically, so I do not need to call `setOrders()` manually.

## 2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

The `orders` collection is placed at the top level because orders belong to students and can contain items from different vendors. This structure makes it easier to query all orders belonging to one student using the `studentUid` field. Each order also stores `vendorName` instead of only the vendor ID, so the order can still display the vendor's name without looking up another document. The item names and prices are copied into the order because they represent the details at the time the student placed the order. If the vendor later changes an item's name or price, the previous order will still show the original information.

## 3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

My personal feature is Favourite Items because the last digit of my matric number is 3. Its data is stored in the Firestore path `favourites/{uid}`, where the document ID is the student's Firebase Authentication UID. The document contains an `items` field, which is an array of favourite menu item IDs. The `subscribeToFavourites()` function in `src/services/favourites.js` listens to this document using `onSnapshot()`. This is the line that reads the saved favourite item IDs:

```js
onData(snapshot.exists() ? snapshot.data().items ?? [] : [])
```

## 4.3 Bugs encountered and fixes

While updating `FavouritesPage.jsx`, the page crashed with the error `Cannot read properties of undefined (reading 'filter')`. The cause was that the code tried to access `vendor.menu`, but menu items were stored in separate Firestore subcollections rather than inside the vendor document. I fixed this by using `subscribeToMenu()` to retrieve the menu items from each vendor's subcollection. I then combined the menu items and filtered them using the favourite item IDs from Firestore. After the fix, the Favourites page loaded correctly and passed the refresh, real-time update and another-browser tests.

## 5. Which is better for the shop, deleting an order or soft-cancelling it?

Soft-cancelling is better for the shop because the order record remains in Firestore with its status changed to `Cancelled`. This allows the shop to keep a record of cancelled orders for future reference while hiding them from the student's Orders page.