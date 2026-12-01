const welcome = (fullname, email) => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome</title>

    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: Arial, Helvetica, sans-serif;
            background-color: #f4f6fb;
            color: #333;
        }

        .email-wrapper {
            width: 100%;
            padding: 40px 15px;
            box-sizing: border-box;
        }

        .email-container {
            max-width: 600px;
            margin: auto;
            background: #ffffff;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 5px 25px rgba(0,0,0,0.06);
        }

        .header {
            background: linear-gradient(135deg, #2563eb, #7c3aed);
            padding: 40px 25px;
            text-align: center;
            color: #ffffff;
        }

        .header h1 {
            margin: 0;
            font-size: 30px;
            font-weight: 700;
        }

        .header p {
            margin: 12px 0 0;
            font-size: 15px;
            color: #e8eaff;
        }

        .content {
            padding: 40px 35px;
            line-height: 1.7;
        }

        .content h2 {
            font-size: 23px;
            color: #1e293b;
        }

        .content p {
            font-size: 15px;
            color: #64748b;
        }

        .button {
            display: inline-block;
            padding: 14px 30px;
            background: #2563eb;
            color: #ffffff !important;
            text-decoration: none;
            border-radius: 7px;
            font-weight: bold;
            margin: 20px 0;
        }

        .features {
            background: #f8fafc;
            padding: 20px;
            border-radius: 8px;
            margin-top: 20px;
        }

        .features p {
            margin: 10px 0;
            color: #475569;
        }

        .footer {
            text-align: center;
            padding: 25px;
            background: #f8fafc;
            border-top: 1px solid #e2e8f0;
        }

        .footer p {
            font-size: 12px;
            color: #94a3b8;
            margin: 5px 0;
        }

        @media only screen and (max-width: 600px) {
            .content {
                padding: 30px 20px;
            }

            .header h1 {
                font-size: 25px;
            }
        }
    </style>
</head>

<body>

    <div class="email-wrapper">
        <div class="email-container">

            <div class="header">
                <h1>Welcome ${fullname}</h1>
                <p>We're excited to have you with us.</p>
            </div>

            <div class="content">

                <h2>Hello  ${email}👋</h2>

                <p>
                    Thank you for joining us. We're delighted to welcome
                    you to our platform.
                </p>

                <p>
                    Your account has been successfully created.
                    You can now explore our platform and enjoy everything
                    we have to offer.
                </p>

                <div class="features">
                    <p>✓ Access your personalized dashboard</p>
                    <p>✓ Explore our latest features</p>
                    <p>✓ Manage your account anytime</p>
                    <p>✓ Get support whenever you need it</p>
                </div>

                <p>
                    We're here to make your experience simple,
                    productive, and enjoyable.
                </p>

                <center>
                    <a href="https://yourwebsite.com/login" class="button">
                        Get Started
                    </a>
                </center>

                <p>
                    If you have any questions, feel free to contact
                    our support team.
                </p>

                <p>
                    Best Regards,<br>
                    <strong>The Team</strong>
                </p>

            </div>

            <div class="footer">
                <p>© 2026 Your Platform. All rights reserved.</p>
                <p>You received this email because you registered on our platform.</p>
                <p>support@yourwebsite.com</p>
            </div>

        </div>
    </div>

</body>
</html>
    `
}

export default welcome