export const VERIFICATION_EMAIL_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify Your Email</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(to right, #4CAF50, #45a049); padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">Verify Your Email</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p>Hello,</p>
    <p>Your verification code is:</p>
    <div style="text-align: center; margin: 30px 0;">
      <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #4CAF50;">{verificationCode}</span>
    </div>
    <p>Enter this code on the verification page to complete your registration.</p>
    <p>This code will expire in 5 minutes for security reasons.</p>
    <p>If you didn't create an account with us, please ignore this email.</p>
    <p>Best regards,<br>Your Ocean Bite Team</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>
`;
export const WELCOMEEMAIL = `
  <!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Welcome Email</title>
    <style>
      body {
        margin: 0;
        padding: 0;
        font-family: Arial, sans-serif;
        background-color: #f8f9fa;
        line-height: 1.6;
        color: #333;
        max-width: 600px;
        margin: 0 auto;
        padding: 20px;
      }

      table {
        border-spacing: 0;
        width: 100%;
      }

      img {
        border: none;
        max-width: 100%;
        display: block;
      }

      .container {
        width: 100%;
        max-width: 600px;
        margin: 0 auto;
        background-color: #ffffff;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        overflow: hidden;
      }

      .header {
        background: linear-gradient(to right, #4caf50, #45a049);
        color: #ffffff;
        padding: 20px;
        text-align: center;
      }

      .header h1 {
        margin: 0;
        font-size: 24px;
      }

      .hero-image {
        width: 100%;
        height: 200px;
        object-fit: cover;
      }

      .content {
        padding: 20px;
        text-align: center;
      }

      .content h2 {
        margin-top: 0;
        font-size: 16px;
        color: #333333;
        text-align: left;
      }

      .content p {
        font-size: 12px;
        color: #555555;
        line-height: 1.5;
        text-align: left;
      }

      .button {
        display: flex;
        justify-content: left;
        margin-top: 20px;
        padding: 5px 10px;
        background: linear-gradient(to right, #4caf50, #45a049);
        color: #ffffff;
        text-decoration: none;
        border-radius: 4px;
        font-size: 14px;
        width: fit-content;
      }

      .button:hover {
        background-color: #4caf50;
      }

      .footer {
        background: linear-gradient(to right, #4caf50, #45a049);

        padding: 15px;
        text-align: center;
        font-size: 14px;
        color: #fff;
      }

      @media screen and (max-width: 600px) {
        .content {
          padding: 15px;
        }
        .header h1 {
          font-size: 20px;
        }
        .content h2 {
          font-size: 18px;
        }
        .content p {
          font-size: 14px;
        }
        .button {
          font-size: 14px;
        }
        .hero-image {
          height: 150px;
        }
      }
    </style>
  </head>
  <body>
    <table role="presentation">
      <tr>
        <td align="center">
          <div class="container">
            <div class="header">
              <h1>Welcome to Nepins Mart</h1>
            </div>

            <img
              src="https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Welcome Banner"
              class="hero-image"
            />

            <div class="content">
              <h2>Hi {name}</h2>
              <p>
                Thank you for joining our Nepins Mart family! We are excited to
                have you on board. Discover amazing deals, exclusive offers, and
                a seamless shopping experience just for you.
              </p>
              <p>Click below to start exploring:</p>
              <a href="[Store URL]" class="button">Start Shopping</a>
              <p>Best regards,<br />Your Ocean Bite Team</p>
            </div>

            <div class="footer">
              <p>&copy; 2024 Ocean Bite. All rights reserved.</p>
              <p>
                If you have any questions, contact us at
                <a href="mailto:support@[yourstore].com"
                  >kasproslytherin@gmail.com</a
                >
              </p>
            </div>
          </div>
        </td>
      </tr>
    </table>

    <div
      style="
        text-align: center;
        margin-top: 20px;
        color: #888;
        font-size: 0.8em;
      "
    >
      <p>This is an automated message, please do not reply to this email.</p>
    </div>
  </body>
</html>


`;
