import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, CheckCircle } from "lucide-react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Integrate with email service (e.g., Mailchimp, SendGrid)
    console.log("Newsletter signup:", email);
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <div className="rounded-xl p-6 md:p-8" style={{backgroundColor: '#0f1f40'}}>
      <div className="flex items-center gap-2 mb-3">
        <Mail className="w-5 h-5 md:w-6 md:h-6" style={{color: '#b4d6e0'}} />
        <h3 className="text-lg md:text-xl font-bold text-white">Stay Updated</h3>
      </div>
      <p className="text-sm md:text-base mb-4" style={{color: '#b4d6e0'}}>
        Get the latest sports news and analysis delivered to your inbox.
      </p>
      
      {subscribed ? (
        <div className="flex items-center gap-2 py-3 text-green-400">
          <CheckCircle className="w-5 h-5" />
          <span className="font-semibold">Thanks for subscribing!</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
          />
          <Button 
            type="submit"
            className="whitespace-nowrap"
            style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}
          >
            Subscribe
          </Button>
        </form>
      )}
    </div>
  );
}