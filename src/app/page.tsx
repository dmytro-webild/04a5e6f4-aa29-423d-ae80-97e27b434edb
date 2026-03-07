"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroCentered from "@/components/sections/hero/HeroCentered";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import FeatureCardNineteen from "@/components/sections/feature/FeatureCardNineteen";
import TestimonialCardTwo from "@/components/sections/testimonial/TestimonialCardTwo";
import MetricCardEleven from "@/components/sections/metrics/MetricCardEleven";
import TeamCardSix from "@/components/sections/team/TeamCardSix";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { Sparkles, Phone } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="small"
      sizing="mediumLarge"
      background="fluid"
      cardStyle="layered-gradient"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Burgundy Beauty"
          navItems={[
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" },
          ]}
          button={{ text: "Book Now", href: "#contact" }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCentered
          title="Your Beauty, Our Passion"
          description="Premium haircuts, coloring, and beauty services at affordable prices. Experience the Burgundy Beauty difference with our friendly stylists in South San Francisco."
          background={{ variant: "downward-rays-static" }}
          avatars={[
            {
              src: "http://img.b2bpic.net/free-photo/smiling-handsome-bearded-african-american-businessman-brown-classic-jacket-isolated-dark-background_613910-6626.jpg",              alt: "Satisfied customer"
            },
            {
              src: "http://img.b2bpic.net/free-photo/attractive-feminine-tender-young-woman-curlyhaired-chubby-smiling-silly-look-camera-blue-eyes-girlfriend-attend-first-date-liking-spend-time-together-boyfriend-have-fun-look-happy-white-background_176420-50549.jpg",              alt: "Happy client"
            },
            {
              src: "http://img.b2bpic.net/free-photo/portrait-smiley-business-woman_23-2148603029.jpg",              alt: "Smiling guest"
            },
          ]}
          avatarText="Trusted by 500+ clients in South San Francisco"
          buttons={[
            { text: "Book an Appointment", href: "#contact" },
            { text: "View Services", href: "#services" },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          tag="About Burgundy Beauty"
          tagIcon={Sparkles}
          title="Expert Stylists, Amazing Prices"
          description="For years, Burgundy Beauty Salon has been South San Francisco's go-to destination for quality haircuts and beauty services. Our stylists, led by the renowned Alice, are passionate about making you look and feel your best—all at prices that don't break the bank."
          metrics={[
            { value: "4.8/5", title: "Customer Rating" },
            { value: "59+", title: "Verified Reviews" },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/furniture-room-background-sofa-contemporary_1203-4464.jpg"
          imageAlt="Burgundy Beauty Salon interior"
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardNineteen
          tag="Our Services"
          title="Services We Offer"
          description="From precision haircuts to vibrant color treatments, we provide a full range of beauty services tailored to you."
          textboxLayout="default"
          useInvertedBackground={true}
          features={[
            {
              id: 1,
              tag: "Classic",              title: "Haircuts & Styling",              subtitle: "Precision cuts for all hair types",              description: "Whether you're looking for a fresh trim, a complete style change, or regular maintenance, our expert stylists deliver precision cuts that enhance your natural features. We work with all hair types and textures.",              imageSrc: "http://img.b2bpic.net/free-photo/hairstylist-giving-haircut-client_23-2148506191.jpg",              imageAlt: "Professional haircut service"
            },
            {
              id: 2,
              tag: "Vibrant",              title: "Hair Coloring",              subtitle: "Bold colors, subtle tones",              description: "Transform your look with professional hair coloring. From natural shades to bold fashion colors, our stylists use premium products and techniques to achieve beautiful, long-lasting results.",              imageSrc: "http://img.b2bpic.net/free-photo/hairdresser-washing-head-woman_23-2147769797.jpg",              imageAlt: "Hair coloring treatment"
            },
            {
              id: 3,
              tag: "Luxe",              title: "Blow-Dry & Treatments",              subtitle: "Smooth, shiny, healthy hair",              description: "Pamper yourself with our blow-dry styling and premium hair treatments. We offer deep conditioning, smoothing treatments, and styling services to leave your hair looking radiant.",              imageSrc: "http://img.b2bpic.net/free-photo/hairdresser-washing-woman-s-hair_23-2148940883.jpg",              imageAlt: "Premium hair treatment"
            },
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="What Our Clients Say"
          description="Real reviews from real customers who love Burgundy Beauty Salon"
          tag="Testimonials"
          tagAnimation="blur-reveal"
          useInvertedBackground={false}
          textboxLayout="default"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",              name: "Alice Testimonial",              role: "Loyal Client",              testimonial: "Alice is the sweetest and gave me a really good haircut at an amazing price! I've been coming back for years and always leave feeling great.",              imageSrc: "http://img.b2bpic.net/free-photo/brunette-woman-getting-her-hair-done_23-2148108762.jpg",              imageAlt: "Alice testimonial"
            },
            {
              id: "2",              name: "Sarah Chen",              role: "Regular Customer",              testimonial: "The staff is incredibly friendly and professional. They listen to what you want and deliver exactly that. Best salon in South San Francisco!",              imageSrc: "http://img.b2bpic.net/free-photo/expressive-middle-aged-woman-posing_344912-2831.jpg",              imageAlt: "Sarah testimonial"
            },
            {
              id: "3",              name: "Maria Rodriguez",              role: "New Client",              testimonial: "Affordable prices without compromising quality. My color treatment turned out beautifully, and the whole experience was so welcoming.",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-woman_23-2148860584.jpg",              imageAlt: "Maria testimonial"
            },
            {
              id: "4",              name: "Jessica Brown",              role: "Frequent Visitor",              testimonial: "I've tried many salons, but Burgundy Beauty stands out for their genuine care and attention to detail. Highly recommended!",              imageSrc: "http://img.b2bpic.net/free-photo/happy-mature-businessman-glasses-shaking-hands-with-female-partner-meeting-co-working-space_74855-10006.jpg",              imageAlt: "Jessica testimonial"
            },
            {
              id: "5",              name: "Emily Thompson",              role: "Returning Customer",              testimonial: "Great atmosphere, skilled stylists, and reasonable prices. It's hard to find all three in one place, but they have it all.",              imageSrc: "http://img.b2bpic.net/free-photo/woman-getting-her-hair-done-beauty-salon_23-2149167393.jpg",              imageAlt: "Emily testimonial"
            },
            {
              id: "6",              name: "Lisa Wong",              role: "Long-Time Client",              testimonial: "Whether it's a quick trim or a complete makeover, the team here always makes me feel special. Best investment in myself!",              imageSrc: "http://img.b2bpic.net/free-photo/short-haired-woman-looking-into-camera-isolated-background-active-emotional-lady-black-jacket-makes-funny-face-white-backdrop_197531-18512.jpg",              imageAlt: "Lisa testimonial"
            },
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardEleven
          tag="Why Choose Us"
          title="By the Numbers"
          description="Burgundy Beauty Salon has earned the trust of hundreds of clients through quality service and genuine care."
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="slide-up"
          metrics={[
            {
              id: "1",              value: "500+",              title: "Happy Clients",              description: "Serving our community with pride",              imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-paying-with-nfc-device_23-2150689989.jpg",              imageAlt: "Community of happy clients"
            },
            {
              id: "2",              value: "10+",              title: "Years Experience",              description: "Established expertise and trust",              imageSrc: "http://img.b2bpic.net/free-photo/pleased-young-brunette-girl-sitting-table-with-makeup-tools-holding-makeup-brushes-isolated-pink-wall-with-copy-space_141793-122844.jpg",              imageAlt: "Years of salon experience"
            },
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardSix
          tag="Meet the Team"
          title="Our Expert Stylists"
          description="The talented professionals behind Burgundy Beauty Salon, dedicated to making you look your best."
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="blur-reveal"
          members={[
            {
              id: "1",              name: "Alice",              role: "Head Stylist & Founder",              imageSrc: "http://img.b2bpic.net/free-photo/woman-japanese-hairdressers-getting-her-hair-done_23-2149395768.jpg",              imageAlt: "Alice, Head Stylist"
            },
            {
              id: "2",              name: "Maria",              role: "Senior Hair Colorist",              imageSrc: "http://img.b2bpic.net/free-photo/woman-getting-her-hair-dyed-by-hairdresser-home_23-2148817229.jpg",              imageAlt: "Maria, Hair Colorist"
            },
            {
              id: "3",              name: "Jennifer",              role: "Precision Cut Specialist",              imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-holding-smartphone_23-2149722005.jpg",              imageAlt: "Jennifer, Cut Specialist"
            },
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get In Touch"
          tagIcon={Phone}
          title="Book Your Appointment"
          description="Ready for your next beauty experience? Contact us to schedule an appointment or learn more about our services."
          background={{ variant: "downward-rays-static" }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/hairdresser-taking-care-her-client_23-2149319785.jpg"
          imageAlt="Burgundy Beauty Salon contact"
          mediaAnimation="slide-up"
          mediaPosition="right"
          inputPlaceholder="Your email address"
          buttonText="Get Updates"
          termsText="We respect your privacy. Unsubscribe anytime. You can also reach us at +1 650-588-7009."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Burgundy Beauty"
          columns={[
            {
              items: [
                { label: "Services", href: "#services" },
                { label: "About", href: "#about" },
                { label: "Testimonials", href: "#testimonials" },
              ],
            },
            {
              items: [
                { label: "Contact", href: "#contact" },
                { label: "Hours", href: "#" },
                { label: "Location", href: "#" },
              ],
            },
            {
              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Booking Terms", href: "#" },
              ],
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
