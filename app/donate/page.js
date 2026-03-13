"use client"
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import FooterNew from '@/components/FooterNew'
import ScrollToHashElement from '@/components/ScrollToHashElement'
import { Heart, DollarSign, Building, Award, CheckCircle } from 'lucide-react'

const Donate = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <ScrollToHashElement />
      <Navbar />
      <HeroSection />
      <DonationOptions />
      <ImpactSection />
      <VideoSection />
      {/* <CorporateSection /> */}
      <FAQSection />
      <FooterNew />
    </div>
  )
}

const HeroSection = () => {
  return (
    <section className="pt-28 pb-16 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        <motion.div
          className="lg:w-1/2"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6">
            <motion.span
              className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Make An Impact Today
            </motion.span>
          </div>
          <motion.h1
            className="text-4xl lg:text-5xl xl:text-6xl font-amigoBold text-primary mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Your Generosity <br />
            <span className="relative">
              Changes Lives
              <motion.div
                className="absolute -bottom-3 left-0 h-1 bg-gradient-to-r from-red-500 to-primary"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.8, duration: 0.6 }}
              />
            </span>
          </motion.h1>
          <motion.p
            className="text-lg text-gray-600 mb-8 max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            NANMMA invites you to join hands in transforming lives through your generous contributions. Every donation helps us provide education, build homes, support medical needs, and create sustainable futures for those in need.
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <a
              href="#donation-options"
              className="px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"
            >
              Donate Now
            </a>
            <a
              href="#impact"
              className="px-8 py-3 bg-white text-primary border border-primary rounded-full font-medium hover:bg-gray-50 transition-all"
            >
              See Our Impact
            </a>
          </motion.div>
          <motion.div
            className="mt-8 bg-white p-4 rounded-lg border border-gray-100 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <p className="text-gray-600 flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              <span><span className="font-bold">NANMMA Inc.</span> is a registered <span className="font-bold">501(c)(3) nonprofit organization</span>. Your donations are <span className="font-bold">tax-deductible</span>.</span>
            </p>
          </motion.div>
        </motion.div>
        <motion.div
          className="lg:w-1/2 relative"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="relative">
            <motion.img
              src="/home-donate.jpg"
              alt="Donating to support communities"
              className="w-full h-auto rounded-2xl shadow-2xl object-cover"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            />
            <motion.div
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
            >
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-lg font-bold text-primary">100,000+</p>
                  <p className="text-sm text-gray-500">Donated in 2025</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="absolute -top-6 -right-6 bg-white p-4 rounded-lg shadow-lg"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
            >
              <div className="flex items-center gap-3">
                <div className="bg-blue-50 p-2 rounded-full">
                  <CheckCircle className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-800">Secure Payments</p>
                  <p className="text-sm text-gray-500">Multiple Options</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const DonationOptions = () => {
  const [paymentMethod, setPaymentMethod] = useState("paypal");

  return (
    <section id="donation-options" className="py-16 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto scroll-mt-24">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-3xl lg:text-4xl font-amigoBold text-primary mb-4">Make Your Donation</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Choose your preferred payment method to make a difference today
        </p>
      </motion.div>

      <motion.div
        className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="p-8 md:p-10">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Payment Method</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                className={`p-4 rounded-lg border transition-all flex flex-col items-center justify-center gap-2 ${paymentMethod === "paypal"
                  ? "border-primary bg-primary/5"
                  : "border-gray-200 hover:bg-gray-50"
                  }`}
                onClick={() => setPaymentMethod("paypal")}
              >
                <img src="https://www.paypalobjects.com/webstatic/mktg/logo/pp_cc_mark_37x23.jpg" alt="PayPal" className="h-8" />
                <span className="text-sm font-medium">PayPal</span>
              </button>
              <button
                className={`p-4 rounded-lg border transition-all flex flex-col items-center justify-center gap-2 ${paymentMethod === "zelle"
                  ? "border-primary bg-primary/5"
                  : "border-gray-200 hover:bg-gray-50"
                  }`}
                onClick={() => setPaymentMethod("zelle")}
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Zelle_logo.svg/1200px-Zelle_logo.svg.png?20200103202638" alt="Zelle" className="h-8" />
                <span className="text-sm font-medium">Zelle</span>
              </button>
            </div>
          </div>

          <div className="mt-8">
            {paymentMethod === "paypal" && (
              <div>
                <p className="mb-4 text-gray-600">
                  Donate securely via PayPal to: <span className="font-bold">Zakat.us@nanmmaonline.org</span>
                </p>
                <a
                  href="https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW"
                  className="w-full py-4 bg-[#0070ba] text-white rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-[#003087] transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src="https://www.paypalobjects.com/webstatic/en_US/i/buttons/PP_logo_h_100x26.png" alt="PayPal" className="h-6" />
                  Donate with PayPal
                </a>
              </div>
            )}

            {paymentMethod === "zelle" && (
              <div className="bg-[#6d1ed4]/5 p-6 rounded-lg border border-[#6d1ed4]/20">
                <h4 className="text-[#6d1ed4] font-bold text-lg mb-2">Donate with Zelle</h4>
                <p className="text-gray-700 mb-4">
                  Send your donation directly to NANMMA using Zelle:
                </p>
                <div className="bg-white p-4 rounded-lg border border-gray-200 mb-4">
                  <p className="font-medium text-gray-900">Zelle Email Address:</p>
                  <p className="text-lg font-bold break-all">donate.us@nanmmaonline.org</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <ol className="list-decimal list-inside text-gray-700 space-y-2">
                    <li>Open your banking app and access Zelle</li>
                    <li>Enter <span className="font-medium">donate.us@nanmmaonline.org</span> as the recipient</li>
                    <li>Enter your donation amount</li>
                    <li>Complete the payment through your banking app</li>
                  </ol>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-gray-50 p-6 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-primary flex-shrink-0" />
            <p className="text-sm text-gray-600">
              <span className="font-medium">Tax-Deductible:</span> NANMMA Inc. is a registered 501(c)(3) nonprofit organization (EIN: XX-XXXXXXX). Your donation is tax-deductible to the extent allowed by law.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

const ImpactSection = () => {
  const impactData = [
    {
      number: "1,000+",
      text: "Lives Impacted",
      icon: <Heart className="w-6 h-6 text-rose-500" />,
      color: "bg-rose-50"
    },
    {
      number: "25+",
      text: "Medical Cases Supported",
      icon: <DollarSign className="w-6 h-6 text-emerald-500" />,
      color: "bg-emerald-50"
    },
    {
      number: "18",
      text: "Families Provided Housing",
      icon: <Building className="w-6 h-6 text-blue-500" />,
      color: "bg-blue-50"
    },
  ];

  return (
    <section id="impact" className="py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-br from-gray-50 to-primary/5 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-3xl lg:text-4xl font-amigoBold text-primary mb-4">Your Generosity In Action</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See the impact your donations have made in our community
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {impactData.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              <div className="p-8">
                <div className={`${item.color} p-3 rounded-full w-fit mb-6`}>
                  {item.icon}
                </div>
                <h3 className="text-4xl font-bold text-primary mb-2">{item.number}</h3>
                <p className="text-lg text-gray-600">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 bg-white rounded-xl shadow-lg overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12">
              <h3 className="text-2xl font-bold text-primary mb-4">Real Stories. Real Impact.</h3>
              <div className="space-y-6">
                <div className="relative pl-6 border-l-2 border-primary">
                  <p className="italic text-gray-600 mb-2">
                    "The support I received from NANMMA during my medical crisis changed my life. I couldn't have afforded my treatment without their help."
                  </p>
                  <p className="font-medium">— Sarah K., Medical Support Recipient</p>
                </div>

                <div className="relative pl-6 border-l-2 border-blue-400">
                  <p className="italic text-gray-600 mb-2">
                    "When the flood destroyed our home, NANMMA was there with immediate assistance. They helped us rebuild not just our house, but our hope."
                  </p>
                  <p className="font-medium">— Ahmed F., Housing Support Recipient</p>
                </div>
              </div>
              <div className="mt-8">
                <a href="/charity/stories" className="inline-flex items-center text-primary font-medium hover:underline">
                  Read more stories
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-4 h-4 ml-1">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="hidden md:block">
              <img src="/home-completion.jpeg" alt="NANMMA Impact" className="w-full h-full object-cover" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const VideoSection = () => {
  const videos = [
    {
      id: "gTQ-aBXhRZM",
      title: "NANMMA Community",
      description: "Learn more about our mission and community initiatives"
    },
    {
      id: "vkTX7HTPNN4",
      title: "Making a Difference",
      description: "See how we're working together to create positive change"
    }
  ];

  return (
    <section id="videos" className="py-16 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto bg-gradient-to-br from-gray-50 to-primary/5 scroll-mt-24">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-3xl lg:text-4xl font-amigoBold text-primary mb-4">Watch Our Videos</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Explore our community initiatives and learn more about the work we do together
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            id={`video${index + 1}`}
            className="bg-white rounded-2xl shadow-xl overflow-hidden scroll-mt-24"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ y: -5 }}
          >
            <div className="relative">
              {/* YouTube Shorts Embed */}
              <div className="relative w-full" style={{ paddingBottom: '177.78%' }}> {/* 9:16 aspect ratio for Shorts */}
                <iframe
                  className="absolute top-0 left-0 w-full h-full rounded-t-2xl"
                  src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1&autoplay=0&mute=1&loop=1&playlist=${video.id}`}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              {/* Gradient overlay for better text readability */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <div className="text-white">
                  <h3 className="text-xl font-bold mb-2">{video.title}</h3>
                  <p className="text-sm opacity-90">{video.description}</p>
                </div>
              </div>
            </div>

            {/* Card content */}
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-red-50 p-2 rounded-full">
                    <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-gray-600">YouTube Shorts</span>
                </div>
                <a
                  href={`https://youtube.com/shorts/${video.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 font-medium text-sm flex items-center gap-1 transition-colors"
                >
                  Watch on YouTube
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Call to action */}
      <motion.div
        className="text-center mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <p className="text-gray-600 mb-6">Ready to support our mission? Your contribution helps us continue our work in the community.</p>
        <a
          href="#donation-options"
          className="inline-flex items-center px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"
        >
          <Heart className="w-5 h-5 mr-2" />
          Donate Now
        </a>
      </motion.div>
    </section>
  )
}

const CorporateSection = () => {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      <motion.div
        className="bg-gradient-to-br from-primary to-blue-900 rounded-2xl shadow-xl overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="grid md:grid-cols-2 items-center">
          <div className="p-8 md:p-12 text-white">
            <h2 className="text-3xl font-amigoBold mb-4">Join Our Volunteer Network</h2>
            <p className="text-lg mb-6">
              Your time and skills can make a meaningful difference in our community. Join our dedicated network of volunteers today!
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-6">
              <h3 className="text-xl font-bold mb-3">Volunteer Opportunities</h3>
              <p className="mb-4">
                We have various opportunities for you to contribute based on your skills, availability, and interests. From event coordination to community outreach, there's a place for everyone.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white/5 p-3 rounded-lg">
                  <p className="font-bold">Community Outreach</p>
                </div>
                <div className="bg-white/5 p-3 rounded-lg">
                  <p className="font-bold">Event Planning</p>
                </div>
                <div className="bg-white/5 p-3 rounded-lg">
                  <p className="font-bold">Administrative Support</p>
                </div>
                <div className="bg-white/5 p-3 rounded-lg">
                  <p className="font-bold">Marketing & Social Media</p>
                </div>
              </div>
            </div>
            <a
              href="/volunteer"
              className="inline-block px-6 py-3 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Become a Volunteer
            </a>
          </div>
          <div className="hidden md:block">
            <img src="/volunteer.jpg" alt="Volunteer Network" className="w-full h-full object-cover" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

const FAQSection = () => {
  const faqs = [
    {
      question: "Is my donation tax-deductible?",
      answer: "Yes, NANMMA Inc. is a registered 501(c)(3) nonprofit organization. All donations are tax-deductible to the extent allowed by law."
    },
    {
      question: "How will my donation be used?",
      answer: "Your donation will go directly to supporting our various initiatives including education, healthcare, housing assistance, and emergency relief efforts."
    },
    {
      question: "Can I make a recurring donation?",
      answer: "Yes! Both our PayPal and Zelle options support recurring donations. Simply set up a recurring payment through your provider."
    },
    {
      question: "How do I get a receipt for my donation?",
      answer: "We automatically send receipts for all donations. If you haven't received one, please contact us at donations@nanmmaonline.org."
    }
  ];

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 max-w-3xl mx-auto">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-3xl font-amigoBold text-primary mb-4">Frequently Asked Questions</h2>
        <p className="text-lg text-gray-600">
          Have questions about donating? We've got answers.
        </p>
      </motion.div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-lg shadow-md overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="p-6">
              <h3 className="text-lg font-bold text-primary mb-2">{faq.question}</h3>
              <p className="text-gray-600">{faq.answer}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Donate
