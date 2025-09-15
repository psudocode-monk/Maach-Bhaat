# Maach Bhaat

Maach Bhaat is a short-form food video sharing app, inspired by Instagram Reels but built around the love for food. Users can upload short recipe or food showcase videos, save their favorites, and explore meals shared by food partners.

---

## Features

- **Upload and preview** short food videos
- Add **titles and descriptions** for each dish
- **Like, save, and comment** on food reels
- **Food partner profile pages** with stats
- **Saved videos section** for quick access
- Authentication with **sessions/cookies**
- Fast and responsive UI with **React + Tailwind**

---

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Other:** Axios for API calls

---

## Setup Instructions

### Prerequisites

- Node.js and npm installed
- MongoDB running locally or on a cloud service (e.g., MongoDB Atlas)

### Backend

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/maach-bhaat.git](https://github.com/your-username/maach-bhaat.git)
    cd maach-bhaat/server
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create a `.env` file:**
    ```ini
    MONGO_URI=your_mongodb_connection_string
    SESSION_SECRET=your_secret_key
    ```

4.  **Start the backend server:**
    ```bash
    npm start
    ```

### Frontend

1.  **Navigate to the client directory:**
    ```bash
    cd ../client
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```

---

## API Endpoints (Sample)

- `POST /api/food` → Upload a new food video
- `GET /api/food/save` → Fetch saved videos
- `POST /api/food/save` → Save or remove a saved food video
- `GET /api/food-partner/:id` → Get a partner's profile and their videos

---

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to add or change.

---

## License

This project is licensed under the **MIT License** - see the LICENSE.md file for details.
