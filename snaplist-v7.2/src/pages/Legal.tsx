import React from 'react';
import { Link } from 'react-router-dom';

export function Terms() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/" className="text-indigo-600 hover:underline mb-8 block">&larr; Back to Home</Link>
      <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
      <div className="prose prose-indigo">
        <p>Last updated: February 21, 2026</p>
        <h3>1. Acceptance of Terms</h3>
        <p>By accessing and using SnapList, you accept and agree to be bound by the terms and provision of this agreement.</p>
        
        <h3>2. Description of Service</h3>
        <p>SnapList provides AI-powered e-commerce listing generation tools. We do not guarantee the accuracy of AI-generated content.</p>
        
        <h3>3. User Accounts</h3>
        <p>You are responsible for maintaining the security of your account and password. SnapList cannot and will not be liable for any loss or damage from your failure to comply with this security obligation.</p>
        
        <h3>4. Payments</h3>
        <p>Services are billed on a subscription basis. You can cancel your subscription at any time.</p>
        
        <h3>5. Limitation of Liability</h3>
        <p>In no event shall SnapList be liable for any indirect, incidental, special, consequential or punitive damages.</p>
      </div>
    </div>
  );
}

export function Privacy() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/" className="text-indigo-600 hover:underline mb-8 block">&larr; Back to Home</Link>
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
      <div className="prose prose-indigo">
        <p>Last updated: February 21, 2026</p>
        <h3>1. Information We Collect</h3>
        <p>We collect information you provide directly to us, such as when you create an account, update your profile, or use our services.</p>
        
        <h3>2. How We Use Your Information</h3>
        <p>We use the information we collect to provide, maintain, and improve our services, including to generate AI listings and process payments.</p>
        
        <h3>3. Data Storage</h3>
        <p>Your data is stored securely. We do not sell your personal data to third parties.</p>
        
        <h3>4. Cookies</h3>
        <p>We use cookies to improve your experience and for authentication purposes.</p>
        
        <h3>5. Contact Us</h3>
        <p>If you have any questions about this Privacy Policy, please contact us at support@snaplist.com.</p>
      </div>
    </div>
  );
}
