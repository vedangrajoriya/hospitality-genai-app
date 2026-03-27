# Generative AI Hospitality App

A full-stack application leveraging Generative AI for hospitality use cases.

## Project Structure

- `frontend/`: React-based UI, built using Vite and Tailwind CSS.
- `backend/`: Python backend handling API interaction and Generative AI integration.

## Setup Instructions

### Backend

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv .venv
   .\.venv\Scripts\activate  # Windows
   # source .venv/bin/activate  # macOS/Linux
   ```
3. Install the dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Define your environment variables in a `.env` file within the `backend` directory.
5. Start the backend server (e.g., using `main.py`).

### Frontend

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Run the frontend development server:
   ```bash
   npm run dev
   ```

## Technologies Used

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Python, relevant AI integrations (e.g., deAPI, Pollinations, etc.)
