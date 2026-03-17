import Image from "next/image";
import HeroSection from "../components/HeroSection";

export default function ContactPage() {
  return (
    <>
      <HeroSection
        backgroundImage="/images/hero-about.jpg"
        title="Contact Us"
      />

      <section className="bg-porcelain">
        <div className="mx-auto flex max-w-[1366px] gap-0 px-0">
          {/* Left column */}
          <div className="flex w-[500px] shrink-0 flex-col px-[160px] py-[120px]">
            <div className="flex flex-col gap-[20px]">
              <h1 className="text-[40px] font-extralight leading-[46px] text-charcoal">
                Let&apos;s talk
              </h1>
              <p className="text-[16px] font-light leading-[24px] text-charcoal opacity-60">
                Whether you have a question, a project in mind, or simply want
                to learn more about what we do — we&apos;d love to hear from
                you. Reach out, and our team will get back to you shortly.
              </p>
            </div>

            <div className="my-[40px] h-px w-full bg-charcoal/20" />

            <div className="flex flex-col gap-[20px]">
              <h2 className="text-[32px] font-extralight leading-[40px] text-charcoal">
                Chat on WhatsApp
              </h2>
              <a
                href="https://wa.me/66225368233"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-dark w-fit gap-[10px]"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M17.05 2.91A9.82 9.82 0 0 0 10.06 0a9.93 9.93 0 0 0-8.58 14.88L0 20l5.27-1.38A9.93 9.93 0 0 0 10.06 20a9.93 9.93 0 0 0 6.99-16.97v-.12zM10.06 18.15a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.13.82.84-3.05-.2-.31a8.27 8.27 0 0 1 12.86-10.2 8.27 8.27 0 0 1-5.87 14.07zm4.53-6.18c-.25-.13-1.47-.73-1.7-.81-.23-.08-.39-.13-.56.12-.17.25-.64.81-.78.98-.14.17-.29.19-.54.06a6.8 6.8 0 0 1-3.37-2.94c-.25-.44.25-.41.73-1.35.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.67.31 2.82 2.82 0 0 0-.88 2.1c0 1.23.9 2.43 1.03 2.6.12.17 1.77 2.7 4.28 3.78.6.26 1.06.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29z"
                    fill="#1a1a1a"
                  />
                </svg>
                Start a Conversation
              </a>
              <p className="text-[14px] font-light leading-[20px] text-charcoal opacity-50">
                Available Monday – Friday, 9:00 – 17:00 (GMT+7)
              </p>
            </div>
          </div>

          {/* Right column */}
          <div className="relative flex flex-1 flex-col">
            <div className="absolute right-0 top-0 h-[1069px] w-[50vw] bg-beige" />

            <div className="relative z-10 px-[80px] py-[120px]">
              <h2 className="mb-[40px] text-[32px] font-extralight leading-[40px] text-charcoal">
                Write to us
              </h2>

              <form className="flex flex-col gap-[30px]">
                <div className="flex flex-col gap-[8px]">
                  <label className="text-[20px] font-light leading-[28px] text-charcoal">
                    First name*
                  </label>
                  <input
                    type="text"
                    required
                    className="border-b border-charcoal/30 bg-transparent pb-[12px] text-[16px] font-light leading-[24px] text-charcoal outline-none focus:border-charcoal"
                  />
                </div>

                <div className="flex flex-col gap-[8px]">
                  <label className="text-[20px] font-light leading-[28px] text-charcoal">
                    Last name*
                  </label>
                  <input
                    type="text"
                    required
                    className="border-b border-charcoal/30 bg-transparent pb-[12px] text-[16px] font-light leading-[24px] text-charcoal outline-none focus:border-charcoal"
                  />
                </div>

                <div className="flex flex-col gap-[8px]">
                  <label className="text-[20px] font-light leading-[28px] text-charcoal">
                    Your email address*
                  </label>
                  <input
                    type="email"
                    required
                    className="border-b border-charcoal/30 bg-transparent pb-[12px] text-[16px] font-light leading-[24px] text-charcoal outline-none focus:border-charcoal"
                  />
                </div>

                <div className="flex flex-col gap-[8px]">
                  <label className="text-[20px] font-light leading-[28px] text-charcoal">
                    WhatsApp (optional)
                  </label>
                  <input
                    type="tel"
                    className="border-b border-charcoal/30 bg-transparent pb-[12px] text-[16px] font-light leading-[24px] text-charcoal outline-none focus:border-charcoal"
                  />
                </div>

                <div className="flex flex-col gap-[8px]">
                  <label className="text-[20px] font-light leading-[28px] text-charcoal">
                    Subject*
                  </label>
                  <input
                    type="text"
                    required
                    className="border-b border-charcoal/30 bg-transparent pb-[12px] text-[16px] font-light leading-[24px] text-charcoal outline-none focus:border-charcoal"
                  />
                </div>

                <div className="flex flex-col gap-[8px]">
                  <label className="text-[20px] font-light leading-[28px] text-charcoal">
                    Interests
                  </label>
                  <input
                    type="text"
                    className="border-b border-charcoal/30 bg-transparent pb-[12px] text-[16px] font-light leading-[24px] text-charcoal outline-none focus:border-charcoal"
                  />
                </div>

                <div className="flex flex-col gap-[8px]">
                  <label className="text-[20px] font-light leading-[28px] text-charcoal">
                    Message*
                  </label>
                  <textarea
                    required
                    rows={5}
                    className="resize-none border-b border-charcoal/30 bg-transparent pb-[12px] text-[16px] font-light leading-[24px] text-charcoal outline-none focus:border-charcoal"
                  />
                </div>

                <label className="flex items-start gap-[12px] cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-[4px] size-[18px] shrink-0 accent-charcoal"
                  />
                  <span className="text-[14px] font-light leading-[20px] text-charcoal opacity-60">
                    I agree to the use of my data as described in the privacy
                    policy and consent to being contacted regarding my enquiry.
                  </span>
                </label>

                <div className="h-[78px] w-[292px] rounded-[3px] bg-[#d9d9d9] flex items-center justify-center">
                  <span className="text-[14px] font-light text-charcoal/40">
                    reCAPTCHA
                  </span>
                </div>

                <button type="submit" className="btn-outline-dark w-[157px]">
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
