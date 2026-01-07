import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface NewsletterRequest {
  email: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email }: NewsletterRequest = await req.json();
    
    // Validate email
    if (!email || !email.includes("@")) {
      console.error("Invalid email provided:", email);
      return new Response(
        JSON.stringify({ error: "Invalid email address" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    console.log("Processing newsletter subscription for:", email);

    // Send confirmation email to subscriber
    const emailResponse = await resend.emails.send({
      from: "Meta Minds <onboarding@resend.dev>",
      to: [email],
      subject: "Welcome to Meta Minds Newsletter! 🚀",
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); padding: 40px 30px; border-radius: 16px 16px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 700;">Welcome to Meta Minds!</h1>
            <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;">You're now part of our growth community</p>
          </div>
          
          <div style="background: #f8fafc; padding: 30px; border-radius: 0 0 16px 16px; border: 1px solid #e2e8f0; border-top: none;">
            <p style="font-size: 16px; margin: 0 0 20px 0;">Hi there! 👋</p>
            
            <p style="font-size: 16px; margin: 0 0 20px 0;">Thank you for subscribing to the Meta Minds newsletter. You've just joined <strong>5,000+ marketers and founders</strong> who receive our weekly growth insights.</p>
            
            <div style="background: white; padding: 20px; border-radius: 12px; margin: 25px 0; border: 1px solid #e2e8f0;">
              <h3 style="margin: 0 0 15px 0; color: #6366f1; font-size: 18px;">Here's what you can expect:</h3>
              <ul style="margin: 0; padding-left: 20px; color: #555;">
                <li style="margin-bottom: 10px;">📈 Weekly actionable growth tips</li>
                <li style="margin-bottom: 10px;">📚 Exclusive guides and resources</li>
                <li style="margin-bottom: 10px;">🎁 Early access to new tools and templates</li>
                <li style="margin-bottom: 0;">💡 Real case studies and success stories</li>
              </ul>
            </div>
            
            <p style="font-size: 16px; margin: 0 0 25px 0;">Keep an eye on your inbox – your first insights are coming soon!</p>
            
            <div style="text-align: center; margin-top: 30px;">
              <a href="https://metaminds.online" style="display: inline-block; background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">Visit Our Website</a>
            </div>
            
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;">
            
            <p style="font-size: 14px; color: #888; text-align: center; margin: 0;">
              You're receiving this because you subscribed at metaminds.online<br>
              <a href="#" style="color: #6366f1;">Unsubscribe</a> if you no longer wish to receive these emails.
            </p>
          </div>
        </body>
        </html>
      `,
    });

    console.log("Email sent successfully:", emailResponse);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Successfully subscribed to newsletter",
        id: emailResponse.data?.id 
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in newsletter-subscribe function:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Failed to subscribe" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
