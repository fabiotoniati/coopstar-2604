import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nome, email, assunto, mensagem } = body;

    if (!nome || !email || !assunto || !mensagem) {
      return NextResponse.json(
        { error: "Todos os campos são obrigatórios." },
        { status: 400 }
      );
    }

    // Integrate with your email service here (Resend, Nodemailer, etc.)
    // Example with Resend:
    // await resend.emails.send({ ... });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Erro interno do servidor." },
      { status: 500 }
    );
  }
}
