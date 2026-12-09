import React, { useState } from "react";
import emailjs from "emailjs-com";
import { motion as Motion } from "framer-motion";
import PcRive from "pc-rive";
import { usePortfolio } from "../data/PortfolioContext";
import { getElementTextClass, getElementTextStyle } from "../utils/textStyles";
import { getSectionSurfaceClassName, getSectionSurfaceStyle, SectionSurfaceBackground } from "../utils/sectionSurface";

const Contact = () => {
  const { contact, site } = usePortfolio();
  const textStyles = site.sectionStyles.contact.elements;
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setStatus("Email delivery is not configured. Please add the EmailJS environment variables.");
      return;
    }

    emailjs
      .send(serviceId, templateId, formData, publicKey)
      .then(
        () => {
          setStatus("Message sent successfully!");
          setFormData({ fullName: "", email: "", subject: "", message: "" });
        },
        () => {
          setStatus("Failed to send message. Try again.");
        }
      );
  };

  return (
 <div className="relative w-full m-0 p-0 bg-transparent transition-colors duration-500">
  <div
    data-preview-element="sectionSurface"
    data-section-surface
    className={`w-full max-w-full mx-auto rounded-2xl overflow-hidden shadow-xl border border-[#D1FAE5] dark:border-[#2E2E3A] bg-white/25 dark:bg-[#161621]/25 transition-colors duration-500 ${getSectionSurfaceClassName(site.sectionStyles.contact)}`}
    style={getSectionSurfaceStyle(site.sectionStyles.contact)}
  >
    <SectionSurfaceBackground background={site.sectionBackgrounds.contact} />
      
        <div className="flex flex-col md:flex-row">

          {/* Left Side Animation */}
          <div
            data-preview-element="contactAnimationPanel"
            className="relative isolate w-full md:w-1/2 bg-[#ECFDF5]/20 dark:bg-[#111118]/20 flex items-center justify-center p-6 md:p-10"
            style={getElementTextStyle(textStyles.contactAnimationPanel)}
          >
            <SectionSurfaceBackground background={textStyles.contactAnimationPanel?.background} />
            <div data-preview-element="contactRive" className="w-full max-w-md h-72 sm:h-80 md:h-[420px]">
              <PcRive
                src={site.contactRive}
                stateMachines={site.contactRiveStateMachine}
                autoplay={true}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Right Side Form */}
          <div
            data-preview-element="contactFormPanel"
            className="relative isolate w-full md:w-1/2 p-8 sm:p-10 lg:p-14 text-[#0F172A] dark:text-[#F5F3FF] flex flex-col justify-center"
            style={getElementTextStyle(textStyles.contactFormPanel)}
          >
            <SectionSurfaceBackground background={textStyles.contactFormPanel?.background} />
            <h2
              data-preview-element="title"
              className={`text-3xl sm:text-4xl font-bold mb-8 text-[#16A34A] dark:text-[#7C3AED] ${getElementTextClass(textStyles.title)}`}
              style={getElementTextStyle(textStyles.title)}
            >
              {contact.title}
            </h2>

            <form onSubmit={sendEmail} className="space-y-5">

              {/* Full Name */}
              <Motion.input
                data-preview-element="formFields"
                data-preview-field="fullName"
                type="text"
                name="fullName"
                placeholder={contact.formLabels?.fullName || "Full Name"}
                value={formData.fullName}
                onChange={handleChange}
                required
                whileFocus={{ scale: 1.02 }}
                className="w-full rounded-xl px-4 py-3 bg-white dark:bg-[#1E1E2A] border border-[#A7F3D0] dark:border-[#2E2E3A] focus:border-[#16A34A] dark:focus:border-[#7C3AED] focus:ring-2 focus:ring-[#16A34A]/30 dark:focus:ring-[#7C3AED]/30 outline-none transition-all"
                style={getElementTextStyle(textStyles.formFields)}
              />

              {/* Email */}
              <Motion.input
                data-preview-element="formFields"
                data-preview-field="email"
                type="email"
                name="email"
                placeholder={contact.formLabels?.email || "Email"}
                value={formData.email}
                onChange={handleChange}
                required
                whileFocus={{ scale: 1.02 }}
                className="w-full rounded-xl px-4 py-3 bg-white dark:bg-[#1E1E2A] border border-[#A7F3D0] dark:border-[#2E2E3A] focus:border-[#16A34A] dark:focus:border-[#7C3AED] focus:ring-2 focus:ring-[#16A34A]/30 dark:focus:ring-[#7C3AED]/30 outline-none transition-all"
                style={getElementTextStyle(textStyles.formFields)}
              />

              <Motion.input
                data-preview-element="formFields"
                data-preview-field="subject"
                type="text"
                name="subject"
                placeholder={contact.formLabels?.subject || "Subject"}
                value={formData.subject}
                onChange={handleChange}
                required
                whileFocus={{ scale: 1.02 }}
                className="w-full rounded-xl px-4 py-3 bg-white dark:bg-[#1E1E2A] border border-[#A7F3D0] dark:border-[#2E2E3A] focus:border-[#16A34A] dark:focus:border-[#7C3AED] focus:ring-2 focus:ring-[#16A34A]/30 dark:focus:ring-[#7C3AED]/30 outline-none transition-all"
                style={getElementTextStyle(textStyles.formFields)}
              />

              {/* Message */}
              <Motion.textarea
                data-preview-element="formFields"
                data-preview-field="message"
                name="message"
                placeholder={contact.formLabels?.message || "Comment or message"}
                value={formData.message}
                onChange={handleChange}
                rows="4"
                required
                whileFocus={{ scale: 1.02 }}
                className="w-full rounded-xl px-4 py-3 bg-white dark:bg-[#1E1E2A] border border-[#A7F3D0] dark:border-[#2E2E3A] focus:border-[#16A34A] dark:focus:border-[#7C3AED] focus:ring-2 focus:ring-[#16A34A]/30 dark:focus:ring-[#7C3AED]/30 outline-none transition-all resize-none"
                style={getElementTextStyle(textStyles.formFields)}
              />

              {/* Submit Button */}
              <Motion.button
                data-preview-element="submitButton"
                type="submit"
                whileTap={{ scale: 0.96 }}
                whileHover={{ scale: 1.03 }}
                className="w-full py-3 rounded-full font-medium text-white bg-[#16A34A] hover:bg-[#15803D] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9] shadow-md hover:shadow-lg transition-all duration-300"
                  style={getElementTextStyle(textStyles.submitButton)}
              >
                {contact.formLabels?.submitButton || "Submit Message"}
              </Motion.button>

              {status && (
                <Motion.p
                  data-preview-element="status"
                  className={`text-sm text-[#16A34A] dark:text-[#A78BFA] mt-2 ${getElementTextClass(textStyles.status)}`}
                  style={getElementTextStyle(textStyles.status)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {status}
                </Motion.p>
              )}
            </form>

            <div className="flex flex-wrap justify-center md:justify-start gap-5 mt-10">
              {contact.socials.map((link, idx) => (
                <Motion.a
                  key={idx}
                  data-preview-element="socialIcon"
                  data-preview-index={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-[#D1FAE5] dark:border-[#2E2E3A] shadow-md hover:shadow-lg transition-all"
                  style={getElementTextStyle(textStyles.socialIcon)}
                  title={link.label}
                >
                  {link.video ? (
                    <video
                      data-preview-element="socialVideo"
                      data-preview-index={idx}
                      src={link.video}
                      autoPlay
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <span data-preview-element="socialLabel" data-preview-index={idx} className={`flex h-full w-full items-center justify-center bg-[#ECFDF5] text-xs font-semibold text-[#166534] dark:bg-[#1E1E2A] dark:text-[#C4B5FD] ${getElementTextClass(textStyles.socialLabel)}`} style={getElementTextStyle(textStyles.socialLabel)}>
                      {link.label}
                    </span>
                  )}
                </Motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;