import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const resend = new Resend(process.env.RESEND_API_KEY);

app.post("/send-mail", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const data = await resend.emails.send({
      from: "JoyBytes Contact <onboarding@resend.dev>",
      to: "joybytes06@gmail.com",
      subject: "New Contact Form Message",
      text: `
        Name: ${name}
        Email: ${email}

        Message:
        ${message}
      `,
    });

    res.json({ success: true, msg: "Email sent successfully!", data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, msg: "Error sending email" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
