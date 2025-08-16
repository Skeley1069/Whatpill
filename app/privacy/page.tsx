import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Eye, Lock, Database, Cookie } from "lucide-react"
import Link from "next/link"

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-green-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Privacy Policy</h1>
              <p className="text-gray-600">How we collect, use, and protect your personal information</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Important Notice */}
        <div className="bg-blue-50 border-l-4 border-blue-400 rounded-lg p-6 mb-8">
          <div className="flex items-start gap-4">
            <Shield className="w-6 h-6 text-blue-600 mt-1" />
            <div>
              <h3 className="font-bold text-blue-800 mb-2">Your Privacy Matters</h3>
              <p className="text-blue-700">
                We are committed to protecting your privacy and handling your personal information responsibly in
                accordance with Australian Privacy Principles and applicable privacy laws.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Introduction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                1. Introduction
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                This Privacy Policy describes how Whatpill? AU ("we", "our", or "us") collects, uses, and shares your
                personal information when you use our website and services.
              </p>
              <p>
                <strong>Effective Date:</strong> This policy is effective as of {new Date().toLocaleDateString("en-AU")}{" "}
                and was last updated on {new Date().toLocaleDateString("en-AU")}.
              </p>
              <p>
                <strong>Australian Privacy Act Compliance:</strong> This policy complies with the Privacy Act 1988 (Cth)
                and the Australian Privacy Principles (APPs).
              </p>
            </CardContent>
          </Card>

          {/* Information We Collect */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                2. Information We Collect
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold mb-2">Personal Information You Provide:</h4>
                <ul className="list-disc pl-6 space-y-1">
                  <li>
                    <strong>Account Information:</strong> Name, email address when you create an account
                  </li>
                  <li>
                    <strong>Reviews and Ratings:</strong> Content you submit about contraceptive medications
                  </li>
                  <li>
                    <strong>Communications:</strong> Messages you send us through contact forms or support
                  </li>
                  <li>
                    <strong>Survey Responses:</strong> Feedback and survey responses (voluntary)
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold mb-2">Information Automatically Collected:</h4>
                <ul className="list-disc pl-6 space-y-1">
                  <li>
                    <strong>Usage Data:</strong> Pages visited, time spent, clicks, search queries
                  </li>
                  <li>
                    <strong>Device Information:</strong> Browser type, operating system, device type
                  </li>
                  <li>
                    <strong>Location Data:</strong> General location (city/state level) for pharmacy finder
                  </li>
                  <li>
                    <strong>Cookies and Tracking:</strong> See our Cookie Policy section below
                  </li>
                </ul>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-semibold mb-2 text-yellow-800">Sensitive Information:</h4>
                <p className="text-yellow-700">
                  <strong>Health Information:</strong> We may collect health-related information through reviews and
                  user interactions. This is considered sensitive information under Australian privacy law and receives
                  additional protection.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* How We Use Information */}
          <Card>
            <CardHeader>
              <CardTitle>3. How We Use Your Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We use your information for the following purposes:</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Service Provision:</h4>
                  <ul className="list-disc pl-4 text-blue-700 space-y-1">
                    <li>Provide and maintain our service</li>
                    <li>Process and display your reviews</li>
                    <li>Personalize your experience</li>
                    <li>Provide customer support</li>
                  </ul>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">Improvement & Analytics:</h4>
                  <ul className="list-disc pl-4 text-green-700 space-y-1">
                    <li>Analyze usage patterns</li>
                    <li>Improve our website and services</li>
                    <li>Develop new features</li>
                    <li>Ensure security and prevent fraud</li>
                  </ul>
                </div>

                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-800 mb-2">Communication:</h4>
                  <ul className="list-disc pl-4 text-purple-700 space-y-1">
                    <li>Send service-related notifications</li>
                    <li>Respond to your inquiries</li>
                    <li>Send important updates (with consent)</li>
                    <li>Provide educational content (optional)</li>
                  </ul>
                </div>

                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <h4 className="font-semibold text-orange-800 mb-2">Legal Compliance:</h4>
                  <ul className="list-disc pl-4 text-orange-700 space-y-1">
                    <li>Comply with legal obligations</li>
                    <li>Protect our rights and property</li>
                    <li>Ensure user safety</li>
                    <li>Respond to legal requests</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Information Sharing */}
          <Card>
            <CardHeader>
              <CardTitle>4. How We Share Your Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="font-semibold text-red-800 mb-2">We DO NOT sell your personal information</h4>
                <p className="text-red-700">
                  We do not sell, rent, or trade your personal information to third parties for their marketing
                  purposes.
                </p>
              </div>

              <p>
                <strong>We may share your information in the following limited circumstances:</strong>
              </p>

              <div className="space-y-3">
                <div className="border-l-4 border-blue-400 pl-4">
                  <h4 className="font-semibold">Service Providers:</h4>
                  <p className="text-gray-700">
                    Third-party companies that help us operate our service (hosting, analytics, customer support). These
                    providers are contractually bound to protect your information.
                  </p>
                </div>

                <div className="border-l-4 border-green-400 pl-4">
                  <h4 className="font-semibold">Public Information:</h4>
                  <p className="text-gray-700">
                    Reviews and ratings you submit are displayed publicly (with your chosen username, not your real name
                    unless you choose to include it).
                  </p>
                </div>

                <div className="border-l-4 border-yellow-400 pl-4">
                  <h4 className="font-semibold">Legal Requirements:</h4>
                  <p className="text-gray-700">
                    When required by law, court order, or to protect our rights, property, or safety, or that of our
                    users or others.
                  </p>
                </div>

                <div className="border-l-4 border-purple-400 pl-4">
                  <h4 className="font-semibold">Business Transfers:</h4>
                  <p className="text-gray-700">
                    In connection with any merger, sale of company assets, financing, or acquisition of all or a portion
                    of our business (with notice to users).
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Cookies and Tracking */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cookie className="w-5 h-5" />
                5. Cookies and Tracking Technologies
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We use cookies and similar tracking technologies to enhance your experience on our website.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Essential Cookies:</h4>
                  <ul className="list-disc pl-4 text-blue-700 space-y-1">
                    <li>Authentication and security</li>
                    <li>Site functionality</li>
                    <li>User preferences</li>
                    <li>Shopping cart/comparison features</li>
                  </ul>
                  <p className="text-xs text-blue-600 mt-2">
                    These cannot be disabled as they are necessary for the site to function.
                  </p>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">Analytics Cookies:</h4>
                  <ul className="list-disc pl-4 text-green-700 space-y-1">
                    <li>Google Analytics</li>
                    <li>Usage statistics</li>
                    <li>Performance monitoring</li>
                    <li>Error tracking</li>
                  </ul>
                  <p className="text-xs text-green-600 mt-2">
                    You can opt out of these through your browser settings or our cookie preferences.
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold mb-2">Managing Cookies:</h4>
                <p>
                  You can control cookies through your browser settings. However, disabling certain cookies may limit
                  your ability to use some features of our website.
                </p>
                <p className="mt-2">
                  <strong>Cookie Consent:</strong> We will ask for your consent before using non-essential cookies, in
                  compliance with Australian privacy laws.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Data Security */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                6. Data Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                We implement appropriate technical and organizational measures to protect your personal information:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">Technical Safeguards:</h4>
                  <ul className="list-disc pl-4 text-green-700 space-y-1">
                    <li>SSL/TLS encryption for data transmission</li>
                    <li>Encrypted data storage</li>
                    <li>Regular security updates</li>
                    <li>Access controls and authentication</li>
                    <li>Regular security audits</li>
                  </ul>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Organizational Measures:</h4>
                  <ul className="list-disc pl-4 text-blue-700 space-y-1">
                    <li>Limited access to personal data</li>
                    <li>Staff training on privacy</li>
                    <li>Data breach response procedures</li>
                    <li>Regular privacy impact assessments</li>
                    <li>Vendor security requirements</li>
                  </ul>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-yellow-800">
                  <strong>Data Breach Notification:</strong> In the event of a data breach that is likely to result in
                  serious harm, we will notify affected individuals and the Office of the Australian Information
                  Commissioner (OAIC) as required by law.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card>
            <CardHeader>
              <CardTitle>7. Your Privacy Rights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Under Australian privacy law, you have the following rights regarding your personal information:</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Access Rights:</h4>
                  <ul className="list-disc pl-4 text-blue-700 space-y-1">
                    <li>Request access to your personal information</li>
                    <li>Know what information we hold about you</li>
                    <li>Understand how we use your information</li>
                    <li>Request a copy of your data</li>
                  </ul>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">Control Rights:</h4>
                  <ul className="list-disc pl-4 text-green-700 space-y-1">
                    <li>Correct inaccurate information</li>
                    <li>Request deletion of your account</li>
                    <li>Withdraw consent for marketing</li>
                    <li>Object to certain processing</li>
                  </ul>
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <h4 className="font-semibold text-purple-800 mb-2">How to Exercise Your Rights:</h4>
                <p className="text-purple-700 mb-2">To exercise any of these rights, contact us at:</p>
                <ul className="list-disc pl-4 text-purple-700 space-y-1">
                  <li>
                    <strong>Email:</strong> privacy@whatpill.com.au
                  </li>
                  <li>
                    <strong>Response Time:</strong> We will respond within 30 days
                  </li>
                  <li>
                    <strong>Verification:</strong> We may need to verify your identity before processing requests
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Data Retention */}
          <Card>
            <CardHeader>
              <CardTitle>8. Data Retention</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                We retain your personal information only as long as necessary for the purposes outlined in this policy:
              </p>

              <div className="space-y-3">
                <div className="border-l-4 border-blue-400 pl-4">
                  <h4 className="font-semibold">Account Information:</h4>
                  <p className="text-gray-700">
                    Retained while your account is active and for 2 years after account deletion (for legal compliance)
                  </p>
                </div>

                <div className="border-l-4 border-green-400 pl-4">
                  <h4 className="font-semibold">Reviews and Ratings:</h4>
                  <p className="text-gray-700">
                    Retained indefinitely to maintain service integrity, but can be anonymized upon request
                  </p>
                </div>

                <div className="border-l-4 border-yellow-400 pl-4">
                  <h4 className="font-semibold">Usage Data:</h4>
                  <p className="text-gray-700">Retained for 2 years for analytics and service improvement purposes</p>
                </div>

                <div className="border-l-4 border-purple-400 pl-4">
                  <h4 className="font-semibold">Legal Requirements:</h4>
                  <p className="text-gray-700">
                    Some information may be retained longer if required by law or for legitimate business purposes
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* International Transfers */}
          <Card>
            <CardHeader>
              <CardTitle>9. International Data Transfers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Some of our service providers may be located outside Australia. When we transfer your personal
                information overseas, we ensure appropriate safeguards are in place:
              </p>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Current International Services:</h4>
                <ul className="list-disc pl-4 text-blue-700 space-y-1">
                  <li>
                    <strong>Hosting:</strong> Vercel (United States) - Privacy Shield certified
                  </li>
                  <li>
                    <strong>Analytics:</strong> Google Analytics (United States) - Adequate protection measures
                  </li>
                  <li>
                    <strong>Email:</strong> [Email provider] - [Protection measures]
                  </li>
                </ul>
              </div>

              <p>
                <strong>Safeguards:</strong> We only transfer data to countries with adequate privacy protections or
                under appropriate safeguards such as standard contractual clauses.
              </p>
            </CardContent>
          </Card>

          {/* Children's Privacy */}
          <Card>
            <CardHeader>
              <CardTitle>10. Children's Privacy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="font-semibold text-red-800 mb-2">Age Restrictions:</h4>
                <p className="text-red-700">
                  Our service is not intended for children under 16 years of age. We do not knowingly collect personal
                  information from children under 16.
                </p>
              </div>

              <p>
                <strong>Parental Rights:</strong> If you are a parent or guardian and believe your child has provided us
                with personal information, please contact us immediately. We will delete such information from our
                records.
              </p>

              <p>
                <strong>Teen Users (16-18):</strong> Users aged 16-18 can use our service but should have parental
                guidance when making health-related decisions.
              </p>
            </CardContent>
          </Card>

          {/* Changes to Privacy Policy */}
          <Card>
            <CardHeader>
              <CardTitle>11. Changes to This Privacy Policy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We may update this Privacy Policy from time to time. We will notify you of any material changes by:</p>

              <ul className="list-disc pl-6 space-y-1">
                <li>Posting the new Privacy Policy on this page</li>
                <li>Updating the "Last Updated" date</li>
                <li>Sending email notification to registered users (for significant changes)</li>
                <li>Displaying a prominent notice on our website</li>
              </ul>

              <p>
                <strong>Continued Use:</strong> Your continued use of our service after any changes constitutes
                acceptance of the updated Privacy Policy.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle>12. Contact Us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>If you have any questions about this Privacy Policy or our privacy practices, please contact us:</p>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Privacy Officer:</h4>
                    <p>
                      <strong>Email:</strong> privacy@whatpill.com.au
                    </p>
                    <p>
                      <strong>Response Time:</strong> Within 30 days
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">General Contact:</h4>
                    <p>
                      <strong>Support:</strong> support@whatpill.com.au
                    </p>
                    <p>
                      <strong>Address:</strong> [Your Business Address]
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Privacy Complaints:</h4>
                <p className="text-blue-700">
                  If you believe we have breached your privacy, you can lodge a complaint with us first. If you're not
                  satisfied with our response, you can contact the Office of the Australian Information Commissioner
                  (OAIC):
                </p>
                <p className="text-blue-700 mt-2">
                  <strong>OAIC:</strong> 1300 363 992 | enquiries@oaic.gov.au | www.oaic.gov.au
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Acknowledgment */}
          <Card>
            <CardHeader>
              <CardTitle>13. Acknowledgment</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                By using our service, you acknowledge that you have read and understood this Privacy Policy and agree to
                the collection, use, and disclosure of your personal information as described herein.
              </p>
              <p className="text-sm text-gray-600 mt-4">
                <strong>Last Updated:</strong> {new Date().toLocaleDateString("en-AU")}
                <br />
                <strong>Version:</strong> 1.0
                <br />
                <strong>Compliance:</strong> Privacy Act 1988 (Cth), Australian Privacy Principles
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Navigation */}
        <div className="mt-12 flex justify-between items-center">
          <Link href="/terms" className="text-blue-600 hover:underline">
            ← Terms of Service
          </Link>
          <Link href="/" className="text-blue-600 hover:underline">
            Back to Home →
          </Link>
        </div>
      </div>
    </div>
  )
}
