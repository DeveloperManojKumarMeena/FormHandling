# React Forms Practice Project

This project demonstrates multiple approaches to handling forms in **React** using functional components and the `useState` hook. It includes examples of controlled components, single-input forms, multi-input forms, and an advanced form with radio buttons, checkboxes, and select dropdowns.

---

## 📁 Project Structure

src/
│
├── App.js # Basic controlled form example
├── MultiInput.js # Multiple input fields handled with a single state object
├── AdvacedForm.js # Advanced form with radio, checkbox, and select inputs
├── App.css # Styling for forms
└── index.js


---

## 🧩 Components Overview

### 1. `App` – Basic Controlled Form
- Uses **individual state variables** for each input.
- Demonstrates controlled inputs with `useState`.
- Logs form values to the console on submit.

**Fields:**
- Name
- Email
- Mobile

---

### 2. `MultiInput` – Multiple Inputs with One State Object
- Uses a **single `FormData` state object**.
- Updates fields dynamically using the `name` attribute.
- Handles form submission with a centralized submit handler.

**Fields:**
- First Name
- Last Name
- Email
- Mobile
- Country

---

### 3. `AdvacedForm` – Advanced Form Handling
- Demonstrates handling of:
  - Text input
  - Radio buttons
  - Select dropdown
  - Checkbox
- Uses conditional logic inside `handleChange` to support different input types.
- Displays selected values in the console on submit.

**Fields:**
- Name
- Gender (Male / Female / Other)
- Country (India / USA / Pakistan)
- Agreement checkbox

---

## ⚙️ Key Concepts Covered

- Controlled Components
- `useState` Hook
- Handling form submission
- Managing multiple inputs with a single state object
- Working with radio buttons, checkboxes, and select inputs
- Preventing default form behavior

---

## ▶️ How to Run the Project

1. Clone the repository:
   ```bash
   git clone <repository-url>
2.Install dependencies:
    npm install
3.Start the development server:
    npm start
4.Open your browser at:
    http://localhost:3000

📝 Notes

All form data is logged to the browser console on submission.

CSS styling is applied via App.css.

This project is intended for learning and practice purposes.

📌 Future Improvements

Form validation

Error handling and user feedback

Reusable input components

Integration with backend APIs

📄 License

This project is open-source and available for educational use.


---

If you want, I can also:
- Fix bugs and typos in your components
- Add form validation
- Refactor everything into reusable components
- Convert this into a single demo app with routing

Just let me know.
