import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Scale, FileText } from "lucide-react"
import Link from "next/link"

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <Scale className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Terms of Service</h1>
              <p className="text-gray-600">Legal terms and conditions for using Whatpill? AU</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Important Notice */}
        <div className="bg-red-50 border-l-4 border-red-400 rounded-lg p-6 mb-8">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-red-600 mt-1" />
            <div>
              <h3 className="font-bold text-red-800 mb-2">Important Legal Notice</h3>
              <p className="text-red-700">
                By using this website, you agree to these terms and acknowledge that this service provides information
                only and does not constitute medical advice. Always consult healthcare professionals for medical
                decisions.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Acceptance of Terms */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                1. Acceptance of Terms
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                By accessing and using Whatpill? AU ("the Website", "the Service"), you accept and agree to be bound by
                the terms and provision of this agreement. If you do not agree to abide by the above, please do not use
                this service.
              </p>
              <p>
                These Terms of Service ("Terms") govern your use of our website located at whatpill.com.au (the
                "Service") operated by Whatpill? AU ("us", "we", or "our").
              </p>
              <p>
                <strong>Effective Date:</strong> These terms are effective as of{" "}
                {new Date().toLocaleDateString("en-AU")} and were last updated on{" "}
                {new Date().toLocaleDateString("en-AU")}.
              </p>
            </CardContent>
          </Card>

          {/* Service Description */}
          <Card>
            <CardHeader>
              <CardTitle>2. Service Description</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Whatpill? AU is an informational website that provides:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Comparative information about contraceptive medications available in Australia</li>
                <li>General educational content about contraceptive options</li>
                <li>User review and rating functionality</li>
                <li>Pharmacy location information</li>
                <li>Price comparison tools</li>
              </ul>
              <p>
                <strong>We do NOT:</strong>
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Sell, dispense, or provide medications</li>
                <li>Provide medical advice, diagnosis, or treatment</li>
                <li>Replace professional medical consultation</li>
                <li>Guarantee the accuracy of all information</li>
              </ul>
            </CardContent>
          </Card>

          {/* Medical Disclaimer */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                3. Medical Disclaimer and Limitations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="font-semibold text-red-800 mb-2">CRITICAL MEDICAL DISCLAIMER:</p>
                <p className="text-red-700">
                  The information provided on this website is for educational and informational purposes only and does
                  not constitute medical advice, diagnosis, or treatment. You should not rely on this information as a
                  substitute for, nor does it replace, professional medical advice, diagnosis, or treatment.
                </p>
              </div>
              <p>
                <strong>Professional Consultation Required:</strong> Always seek the advice of your physician or other
                qualified health provider with any questions you may have regarding a medical condition or medication.
                Never disregard professional medical advice or delay in seeking it because of something you have read on
                this website.
              </p>
              <p>
                <strong>Individual Variation:</strong> Contraceptive effectiveness, side effects, and suitability vary
                significantly between individuals. What works for one person may not work for another.
              </p>
              <p>
                <strong>Emergency Situations:</strong> If you think you may have a medical emergency, call your doctor
                or 000 immediately. This website does not recommend or endorse any specific tests, physicians, products,
                procedures, opinions, or other information that may be mentioned on the site.
              </p>
            </CardContent>
          </Card>

          {/* User Accounts and Responsibilities */}
          <Card>
            <CardHeader>
              <CardTitle>4. User Accounts and Responsibilities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                <strong>Account Creation:</strong> You may create an account to access certain features. You are
                responsible for maintaining the confidentiality of your account and password.
              </p>
              <p>
                <strong>Accurate Information:</strong> You agree to provide accurate, current, and complete information
                during registration and to update such information to keep it accurate, current, and complete.
              </p>
              <p>
                <strong>Prohibited Uses:</strong> You may not use our service:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
                <li>
                  To violate any international, federal, provincial, or state regulations, rules, laws, or local
                  ordinances
                </li>
                <li>
                  To infringe upon or violate our intellectual property rights or the intellectual property rights of
                  others
                </li>
                <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                <li>To submit false or misleading information</li>
                <li>To upload or transmit viruses or any other type of malicious code</li>
              </ul>
            </CardContent>
          </Card>

          {/* User-Generated Content */}
          <Card>
            <CardHeader>
              <CardTitle>5. User-Generated Content and Reviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                <strong>Review Guidelines:</strong> When submitting reviews or other content, you agree that:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Your content is based on your personal experience</li>
                <li>You will not provide medical advice to other users</li>
                <li>You will not make false or misleading claims</li>
                <li>You will respect the privacy of others</li>
                <li>Your content does not violate any laws or regulations</li>
              </ul>
              <p>
                <strong>Content Ownership:</strong> You retain ownership of content you submit, but grant us a
                non-exclusive, worldwide, royalty-free license to use, modify, and display your content in connection
                with our service.
              </p>
              <p>
                <strong>Moderation:</strong> We reserve the right to remove any content that violates these terms or is
                deemed inappropriate, without notice.
              </p>
            </CardContent>
          </Card>

          {/* Data Accuracy and Sources */}
          <Card>
            <CardHeader>
              <CardTitle>6. Information Accuracy and Sources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                <strong>Data Sources:</strong> Information is sourced from official Australian databases including TGA
                (Therapeutic Goods Administration), PBS (Pharmaceutical Benefits Scheme), and manufacturer product
                information.
              </p>
              <p>
                <strong>Accuracy Limitations:</strong> While we strive for accuracy, we cannot guarantee that all
                information is current, complete, or error-free. Medication information, prices, availability, and
                regulations may change without notice.
              </p>
              <p>
                <strong>Verification Responsibility:</strong> Users are responsible for verifying information with
                healthcare providers and pharmacies before making any medical or purchasing decisions.
              </p>
            </CardContent>
          </Card>

          {/* Privacy and Data Protection */}
          <Card>
            <CardHeader>
              <CardTitle>7. Privacy and Data Protection</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your
                information when you use our service. By using our service, you agree to the collection and use of
                information in accordance with our Privacy Policy.
              </p>
              <p>
                <Link href="/privacy" className="text-blue-600 hover:underline">
                  View our complete Privacy Policy →
                </Link>
              </p>
            </CardContent>
          </Card>

          {/* Intellectual Property */}
          <Card>
            <CardHeader>
              <CardTitle>8. Intellectual Property Rights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                The service and its original content, features, and functionality are and will remain the exclusive
                property of Whatpill? AU and its licensors. The service is protected by copyright, trademark, and other
                laws.
              </p>
              <p>
                <strong>Permitted Use:</strong> You may access and use the service for personal, non-commercial purposes
                only.
              </p>
              <p>
                <strong>Prohibited Use:</strong> You may not reproduce, distribute, modify, create derivative works of,
                publicly display, publicly perform, republish, download, store, or transmit any of the material on our
                service without prior written consent.
              </p>
            </CardContent>
          </Card>

          {/* Disclaimers and Limitation of Liability */}
          <Card>
            <CardHeader>
              <CardTitle>9. Disclaimers and Limitation of Liability</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="font-semibold text-yellow-800 mb-2">IMPORTANT LIABILITY LIMITATIONS:</p>
                <p className="text-yellow-700">
                  To the fullest extent permitted by applicable law, we disclaim all warranties, express or implied,
                  regarding the service and your use thereof.
                </p>
              </div>
              <p>
                <strong>Service Availability:</strong> We do not warrant that the service will be uninterrupted, timely,
                secure, or error-free.
              </p>
              <p>
                <strong>Information Accuracy:</strong> We do not warrant the accuracy, completeness, or usefulness of
                any information on the service.
              </p>
              <p>
                <strong>Limitation of Liability:</strong> In no event shall Whatpill? AU, its directors, employees,
                partners, agents, suppliers, or affiliates be liable for any indirect, incidental, special,
                consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill,
                or other intangible losses, resulting from your use of the service.
              </p>
            </CardContent>
          </Card>

          {/* Australian Consumer Law */}
          <Card>
            <CardHeader>
              <CardTitle>10. Australian Consumer Law</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                <strong>Consumer Guarantees:</strong> Nothing in these terms excludes, restricts, or modifies any
                consumer guarantees, warranties, or other rights that you may have under the Australian Consumer Law or
                other applicable laws that cannot be excluded, restricted, or modified by agreement.
              </p>
              <p>
                <strong>Liability Limitation:</strong> To the extent permitted by law, our liability for breach of any
                consumer guarantee that cannot be excluded is limited to, at our option:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Re-supplying the services; or</li>
                <li>Paying the cost of having the services supplied again</li>
              </ul>
            </CardContent>
          </Card>

          {/* Governing Law */}
          <Card>
            <CardHeader>
              <CardTitle>11. Governing Law and Jurisdiction</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                These Terms shall be interpreted and governed by the laws of Australia. Any disputes relating to these
                terms or the service will be subject to the exclusive jurisdiction of the courts of Australia.
              </p>
            </CardContent>
          </Card>

          {/* Changes to Terms */}
          <Card>
            <CardHeader>
              <CardTitle>12. Changes to Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a
                revision is material, we will try to provide at least 30 days notice prior to any new terms taking
                effect.
              </p>
              <p>
                <strong>Notification:</strong> We will notify users of changes through:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Email notification to registered users</li>
                <li>Prominent notice on the website</li>
                <li>Updated "Last Modified" date on this page</li>
              </ul>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle>13. Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>If you have any questions about these Terms of Service, please contact us:</p>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <p>
                  <strong>Email:</strong> legal@whatpill.com.au
                </p>
                <p>
                  <strong>Support:</strong> support@whatpill.com.au
                </p>
                <p>
                  <strong>Address:</strong> [Your Business Address]
                </p>
                <p>
                  <strong>ABN:</strong> [Your Australian Business Number]
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Acknowledgment */}
          <Card>
            <CardHeader>
              <CardTitle>14. Acknowledgment</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                By using our service, you acknowledge that you have read these Terms of Service and agree to be bound by
                them. If you do not agree to these terms, you must not use our service.
              </p>
              <p className="text-sm text-gray-600 mt-4">
                <strong>Last Updated:</strong> {new Date().toLocaleDateString("en-AU")}
                <br />
                <strong>Version:</strong> 1.0
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Navigation */}
        <div className="mt-12 flex justify-between items-center">
          <Link href="/" className="text-blue-600 hover:underline">
            ← Back to Home
          </Link>
          <Link href="/privacy" className="text-blue-600 hover:underline">
            Privacy Policy →
          </Link>
        </div>
      </div>
    </div>
  )
}
