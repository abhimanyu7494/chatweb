
const sendOTPEmail = async (
  email,
  otp,
  type = "verification"
) => {
  try {
    const isReset = type === "reset";

    const subject = isReset
      ? `${otp} is your LoopChat password reset code`
      : `${otp} is your LoopChat verification code`;

    const html = `
      <div style="font-family:Arial;padding:20px">
        <h2>LoopChat</h2>
        <p>${isReset ? "Reset your password" : "Verify your email"}</p>
        <h1 style="letter-spacing:6px">${otp}</h1>
        <p>This code expires in 15 minutes.</p>
      </div>
    `;
console.log("Sender:", process.env.BREVO_SENDER_EMAIL);
console.log("Sender valid:", !!process.env.BREVO_SENDER_EMAIL);
    const response = await fetch(
      "https://api.brevo.com/v3/smtp/email",
      {
        method: "POST",
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          sender: {
            name: "LoopChat",
            email: process.env.BREVO_SENDER_EMAIL
          },
          to: [{ email }],
          subject,
          htmlContent: html
        })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("Brevo error:", result);
      return false;
    }

    console.log("Brevo email sent:", result.messageId);
    return true;

  } catch (error) {
    console.error("Brevo error:", error);
    return false;
  }
};

module.exports = sendOTPEmail;
