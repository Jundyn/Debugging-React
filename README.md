# 🐞 React Debugging Practice App

## 📌 Overview

This project is a sample React application designed to practice debugging using React Developer Tools. The app contains intentional bugs related to props, state management, and list rendering.

The goal of this exercise is to identify, analyze, and fix these issues while documenting the debugging process.

---

## ⚙️ Features

* Multiple React components
* State management using hooks
* Props passing between components
* Intentional bugs for debugging practice

---

## 🛠️ Tools Used

* React (Create React App)
* React Developer Tools (Browser Extension)
* VS Code

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Application

```bash
npm start
```

### 3. Open in Browser

Navigate to:

```
http://localhost:3000
```

---

## 🔍 Debugging Process

### Step 1: Inspect Components

* Open React Developer Tools
* Navigate to the **Components** tab
* Explore the component tree (`App`, `UserList`, `UserCard`, `Counter`)

---

### Step 2: Identify Issues

#### ❌ Issue 1: Missing `key` Prop

* **Location:** `UserList.js`
* **Problem:** React warning about missing keys in list rendering
* **Fix:** Added a unique `key` prop to each `UserCard`

```jsx
<UserCard key={user.id} user={user} />
```

---

#### ❌ Issue 2: Incorrect Props Usage

* **Location:** `UserCard.js`
* **Problem:** Component received `userData` but tried to access `user`
* **Fix:** Updated prop usage to match the passed data

```jsx
<p>Name: {props.userData.name}</p>
<p>Age: {props.userData.age}</p>
```

---

#### ❌ Issue 3: State Update Bug

* **Location:** `Counter.js`
* **Problem:** Counter only incremented by 1 instead of 2
* **Cause:** Stale state updates
* **Fix:** Used functional state updates

```jsx
setCount(prev => prev + 1);
setCount(prev => prev + 1);
```

---

## ✅ Verification

After applying fixes:

* Application renders correctly
* No console warnings or errors
* Props and state display correctly in React DevTools
* Counter updates as expected

---

## 📚 Key Learnings

* How to inspect props and state using React DevTools
* Importance of unique keys in lists
* Correct handling of props between components
* Avoiding stale state issues with functional updates
* Efficient debugging workflow in React

---

## 🎯 Conclusion

This exercise demonstrates how React Developer Tools can be used effectively to diagnose and fix common issues in React applications. Debugging becomes easier when you systematically inspect components, verify data flow, and apply targeted fixes.

---

## 👨‍💻 Author

Your Name Here

---
