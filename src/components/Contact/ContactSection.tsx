import { useForm } from "@formspree/react";
import { useEffect, useRef } from "react";
import SectionTitle from "../SectionTitle";
import { contactDetails } from "../../data/info";
import ContactDetails from "./ContactDetails";
import type { ContactDetailsProps } from "../../types";
import { FiArrowUpRight } from "react-icons/fi";
import { useFadeUp } from "../../hooks/useFadeUp";

function ContactSection() {
  const container = useFadeUp();

  // using Formspree hook to handle form submission
  const [state, handleSubmit] = useForm("mljnvwln");
  // accessing the form through useRef
  const formRef = useRef<HTMLFormElement>(null);
  // resetting the form when the form submission is successful.
  useEffect(() => {
    if (state.succeeded) {
      formRef.current?.reset();
    }
  }, [state.succeeded]);

  return (
    <section
      ref={container}
      id="contact"
      className="py-16 scroll-mt-16 grid gap-2 md:gap-5 lg:gap-7"
    >
      <SectionTitle
        eyebrow="GET IN TOUCH"
        title="Let's Work Together"
        eyebrowClassName="fade-upwards"
        titleClassName="fade-upwards"
      />
      <p className="fade-upwards">
        Have a project in mind or an oppurtunity to discuss? I'd love to hear
        from you.
      </p>
      <div className="grid gap-5 md:grid-cols-[1.3fr_1fr]">
        <div className="fade-upwards flex flex-col gap-2 items-start">
          <h3 className="mb-2 text-heading">Let's Connect</h3>
          <p>
            I am open to discussing junior developer opportunities,
            collaborations and intresting projects.
          </p>
          <div className="flex flex-col gap-3 md:gap-5">
            {contactDetails.map((contact: ContactDetailsProps) => (
              <ContactDetails key={contact.ariaLabel} {...contact} />
            ))}
          </div>
        </div>
        <div className="">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="fade-upwards flex flex-col p-4 bg-surface rounded-2xl"
          >
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="e.g John Smith"
              required
              autoComplete="name"
              minLength={2}
              maxLength={100}
              className="form-inputs focus-outline"
            />

            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="e.g johnsmith@example.com"
              required
              autoComplete="email"
              className="form-inputs focus-outline"
            />

            <label htmlFor="message">Message</label>
            <textarea
              name="message"
              id="message"
              rows={5}
              required
              placeholder="Your message"
              minLength={10}
              maxLength={2000}
              className="form-inputs focus-outline"
            ></textarea>

            <button
              disabled={state.submitting}
              type="submit"
              className="group flexBox gap-1 text-background bg-primary hover:bg-primary-hover transition-colors duration-300 focus-outline focus-visible:outline-offset-4 rounded-lg cursor-pointer p-2 mt-2"
            >
              {state.submitting ? "Sending..." : "Send Message"}
              <FiArrowUpRight className="inline-block link-arrow-hover" />
            </button>
            {state.succeeded && (
              <p role="status" className="text-success mt-2">
                Message sent successfully!
              </p>
            )}
            {state.errors && (
              <p role="alert" className="text-error mt-2">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
