const nodemailer = require("nodemailer");

exports.sendCongratulationsMail = async (
  userEmail,
  userName,
  orderId,
  totalPrice
) => {

  try {

    // TRANSPORTER
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });


    // MAIL CONTENT
    const mailOptions = {
      from: `"MyEcommerce" <${process.env.EMAIL_USER}>`,
      to: userEmail,

      subject: "Order Placed Successfully",

      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">

          <h2 style="color:#7c3aed;">
            Thank You ${userName}!
          </h2>

          <p>
            Your order has been placed successfully.
          </p>

          <div style="
            background:#f5f3ff;
            padding:15px;
            border-radius:10px;
            margin:20px 0;
          ">

            <h3 style="margin:0 0 10px 0;">
              Order Details
            </h3>

            <p>
              <strong>Order ID:</strong> ${orderId}
            </p>

            <p>
              <strong>Total Amount:</strong> ₹${totalPrice}
            </p>

          </div>

          <p>
            We will deliver your order soon 
          </p>

          <br/>

          <p>
            Regards,<br/>
            <strong>MyEcommerce Team</strong>
          </p>

        </div>
      `,
    };


    // SEND MAIL
    await transporter.sendMail(mailOptions);

    console.log("Order email sent successfully");

  } catch (error) {

    console.log("Email sending failed:", error.message);

  }
};