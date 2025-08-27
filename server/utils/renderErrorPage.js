import dotenv from "dotenv";
dotenv.config();

export const renderErrorPage = (res, message, redirectUrl = "/login") => {
  return res.status(400).send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>Login Error</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background-color: #f9fafb;
        }
        .card {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          text-align: center;
          max-width: 400px;
        }
        h2 {
          color: #b91c1c;
          margin-bottom: 1rem;
        }
        p {
          color: #374151;
        }
        a {
          display: inline-block;
          margin-top: 1rem;
          padding: 10px 16px;
          background: #2563eb;
          color: white;
          text-decoration: none;
          border-radius: 6px;
        }
        a:hover {
          background: #1d4ed8;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h2>${message}</h2>
        <p>Please try again or go back to login.</p>
        <a href="http://localhost:5173/login">Go back to Login</a>
      </div>
    </body>
    </html>
  `);
};