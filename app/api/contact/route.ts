import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const FROM_EMAIL = "onboarding@resend.dev"; // Cambiar cuando tengas dominio verificado
const TO_EMAIL = "ssalazarb918@gmail.com";

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    // Si no hay API key configurada, solo loguear
    if (!resend) {
      console.log("Contact form submission (no API key configured):", { name, email, message });
      return NextResponse.json({
        message: "Message received (demo mode). Configure RESEND_API_KEY to enable email sending.",
      });
    }

    // Enviar correo al dueño del portafolio
    const { data: ownerData, error: ownerError } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      subject: `Nuevo mensaje de ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Nuevo mensaje de contacto</h2>
          <p><strong>Nombre:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <div style="margin-top: 20px; padding: 16px; background: #f5f5f5; border-radius: 8px;">
            <p style="margin: 0; white-space: pre-wrap;">${message}</p>
          </div>
        </div>
      `,
    });

    if (ownerError) {
      console.error("Resend error (owner):", ownerError);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    // Enviar correo de confirmación al remitente
    const { error: senderError } = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: "¡Gracias por contactarme!",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">¡Hola ${name}!</h2>
          <p>Gracias por tomarte el tiempo de escribirme. He recibido tu mensaje y te responderé lo antes posible.</p>
          <div style="margin-top: 20px; padding: 16px; background: #f5f5f5; border-radius: 8px;">
            <p style="margin: 0 0 8px 0;"><strong>Tu mensaje:</strong></p>
            <p style="margin: 0; white-space: pre-wrap;">${message}</p>
          </div>
          <p style="margin-top: 20px;">Mientras tanto, puedes explorar más de mi trabajo en <a href="https://santiagosalazar.dev" style="color: #e8191d;">mi portafolio</a>.</p>
          <p style="margin-top: 20px; color: #666; font-size: 14px;">— Santiago Salazar</p>
        </div>
      `,
    });

    if (senderError) {
      console.error("Resend error (sender):", senderError);
      // No fallar si el correo de confirmación falla, el mensaje principal sí se envió
    }

    return NextResponse.json({
      message: "Message received. I'll get back to you soon!",
      id: ownerData?.id,
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
