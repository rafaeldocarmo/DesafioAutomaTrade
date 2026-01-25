import { Resend } from 'resend';
import { env } from '~/env';
import type { Session } from '~/server/lib/client';
import VerificationEmailTemplate from './verification-template';

const resend = new Resend(env.RESEND_API_KEY);

export const sendEmail = async (url: string, user: Session) => {
  await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: user.email,
    subject: 'Verify Email',
    react: VerificationEmailTemplate({ url, name: user.name })
  });
} 