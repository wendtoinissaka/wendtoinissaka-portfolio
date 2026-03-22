// app/actions/contact.ts
"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters")
});

export async function sendEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  try {
    // Validation
    const validated = contactSchema.parse(data);
    
    // Ici tu peux intégrer Resend, Nodemailer, ou un webhook Slack/Discord
    // Exemple avec Resend :
    /*
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'yog.devmail@gmail.com',
      subject: `New Contact: ${validated.subject}`,
      html: `
        <h2>New message from ${validated.name}</h2>
        <p><strong>Email:</strong> ${validated.email}</p>
        <p><strong>Subject:</strong> ${validated.subject}</p>
        <p><strong>Message:</strong></p>
        <p>${validated.message}</p>
      `
    });
    */

    // Simulation pour l'instant
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log("Email sent:", validated);
    
    return { success: true };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { 
        success: false, 
        error: error.errors[0].message 
      };
    }
    
    return { 
      success: false, 
      error: "Failed to send email. Please try again later." 
    };
  }
}