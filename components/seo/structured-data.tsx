"use client"

import { useEffect } from "react"

interface StructuredDataProps {
  type: "website" | "organization" | "medicalWebPage"
}

export default function StructuredData({ type }: StructuredDataProps) {
  useEffect(() => {
    let structuredData: any = {}

    switch (type) {
      case "website":
        structuredData = {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Whatpill? AU",
          description: "Compare contraceptive pills available in Australia",
          url: "https://whatpill.com.au",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://whatpill.com.au/?search={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }
        break

      case "organization":
        structuredData = {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Whatpill? AU",
          description: "Australian contraceptive pill comparison service",
          url: "https://whatpill.com.au",
          logo: "https://whatpill.com.au/logo.png",
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+61-xxx-xxx-xxx",
            contactType: "customer service",
            areaServed: "AU",
            availableLanguage: "English",
          },
        }
        break

      case "medicalWebPage":
        structuredData = {
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: "Contraceptive Pill Information",
          description: "Comprehensive information about contraceptive pills available in Australia",
          url: "https://whatpill.com.au",
          medicalAudience: {
            "@type": "MedicalAudience",
            audienceType: "Patient",
          },
          about: {
            "@type": "MedicalCondition",
            name: "Contraception",
          },
        }
        break
    }

    if (Object.keys(structuredData).length > 0) {
      const script = document.createElement("script")
      script.type = "application/ld+json"
      script.text = JSON.stringify(structuredData)
      document.head.appendChild(script)

      return () => {
        document.head.removeChild(script)
      }
    }
  }, [type])

  return null
}
