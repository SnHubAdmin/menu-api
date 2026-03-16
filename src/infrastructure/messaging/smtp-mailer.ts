// src/infrastructure/messaging/smtp-mailer.ts
import nodemailer from "nodemailer";
import { env } from "../config/env";
import { logger } from "../logger/pino";

export class SmtpMailer {
  private transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },

    // ajuda em alguns providers
    requireTLS: env.SMTP_PORT === 587,
  });

  async verify() {
    await this.transporter.verify();
    logger.info({ host: env.SMTP_HOST, port: env.SMTP_PORT }, "SMTP verified");
  }

  async sendPasswordReset(to: string, resetUrl: string) {
    const info = await this.transporter.sendMail({
      from: env.SMTP_FROM,
      to,
      subject: "Redefinição de senha",
      text: `Para redefinir sua senha, acesse: ${resetUrl}\n\nSe você não solicitou, ignore este email.`,
    });

    logger.info({ to, messageId: info.messageId }, "SMTP password reset sent");
  }
}