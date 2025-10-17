"use client";

import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import SocialProofTwo from '@/components/sections/socialProof/SocialProofTwo';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { ThemeProvider } from "@/providers/ThemeProvider";

const assetMap = [
  {"id":"heroImage","url":"https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Close-up of a smartphone screen showing various social media app icons such as Facebook and Twitter."},
  {"id":"aboutImage","url":"https://images.pexels.com/photos/34332317/pexels-photo-34332317.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"modern tech workspace - Photo by Pew Nguyen"},
  {"id":"featureImage1","url":"https://images.pexels.com/photos/7988114/pexels-photo-7988114.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A developer writing code on a laptop, displaying programming scripts in an office environment."},
  {"id":"featureImage2","url":"https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A close-up of a hand with a pen analyzing data on colorful bar and line charts on paper."},
  {"id":"socialProofLogo1","url":"https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A vibrant retro Apple logo with rainbow colors on a sleek black background."},
  {"id":"socialProofLogo2","url":"https://images.pexels.com/photos/7661590/pexels-photo-7661590.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Visual representation of branding, identity, and marketing strategies."},
  {"id":"contactImage","url":"https://images.pexels.com/photos/34325550/pexels-photo-34325550.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A focused businesswoman delivering a presentation in a modern office setting. Ideal for business and corporate themes."}
];

export default function Page() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal brandName="Webild" />
      </div>
      <div id="hero" data-section="hero" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <HeroBillboard
            title="Transform Your Business"
            description="Innovative IT solutions to accelerate your growth."
            imageSrc={assetMap.find(a => a.id === "heroImage")?.url || "/public/images/placeholder.webp"}
            buttons={[{ text: "Learn More", href: "#about" }]}
          />
        </div>
      </div>
      <div id="about" data-section="about" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <SplitAbout
            title="Who We Are"
            description="Delivering tech excellence through creative solutions."
            bulletPoints={[
              { title: "Expertise", description: "Years of experience in IT solutions." },
              { title: "Innovation", description: "Driving new standards in technology." }
            ]}
            imageSrc={assetMap.find(a => a.id === "aboutImage")?.url || "/public/images/placeholder.webp"}
          />
        </div>
      </div>
      <div id="feature" data-section="feature" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <FeatureCardThree
            title="Our Services"
            description="Comprehensive solutions to meet your needs."
            features={[
              {
                id: "01",
                title: "Custom Development",
                description: "Tailored software solutions for your business.",
                imageSrc: assetMap.find(a => a.id === "featureImage1")?.url || "/public/images/placeholder.webp"
              },
              {
                id: "02",
                title: "Data Analytics",
                description: "Unlock insights from your data.",
                imageSrc: assetMap.find(a => a.id === "featureImage2")?.url || "/public/images/placeholder.webp"
              }
            ]}
          />
        </div>
      </div>
      <div id="socialProof" data-section="socialProof" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <SocialProofTwo
            title="Trusted By"
            description="Join thousands of satisfied clients."
            logos={[
              assetMap.find(a => a.id === "socialProofLogo1")?.url || "/public/images/placeholder.webp",
              assetMap.find(a => a.id === "socialProofLogo2")?.url || "/public/images/placeholder.webp"
            ]}
          />
        </div>
      </div>
      <div id="contact" data-section="contact" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <ContactSplit
            tag="Get In Touch"
            title="Connect With Us"
            description="We'd love to hear from you."
            imageSrc={assetMap.find(a => a.id === "contactImage")?.url || "/public/images/placeholder.webp"}
          />
        </div>
      </div>
      <div id="footer" data-section="footer" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <FooterBase
            columns={[
              {
                title: "Company",
                items: [
                  { label: "About", href: "#about" },
                  { label: "Contact", href: "#contact" }
                ]
              },
              {
                title: "Resources",
                items: [
                  { label: "Blog", href: "#blog" },
                  { label: "FAQ", href: "#faq" }
                ]
              }
            ]}
            copyrightText="© 2025 | Webild"
          />
        </div>
      </div>
    </ThemeProvider>
  );
}
