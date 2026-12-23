import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import TitleHeader from "../components/TitleHeader";
import ContactExperience from "../components/models/contact/ContactExperience";
import SocialLinks from "../components/SocialLinks";
import { RefreshCw, Send } from "lucide-react";
import { useTheme } from "../theme/themeStore";

const generateCaptcha = () => {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  let str = '';
  for(let i = 0; i < 6; i++) {
    str += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return str;
};

const Contact = () => {
  const { resolved } = useTheme();
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [captchaCode, setCaptchaCode] = useState(generateCaptcha());
  const [userCaptcha, setUserCaptcha] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (userCaptcha !== captchaCode) {
      alert("Incorrect Captcha");
      setCaptchaCode(generateCaptcha());
      setUserCaptcha("");
      return;
    }

    setLoading(true); // Show loading state

    try {
      if (!import.meta.env.VITE_APP_EMAILJS_SERVICE_ID) {
        throw new Error("EmailJS environment variables are missing!");
      }

      await emailjs.sendForm(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );

      setLoading(false);
      alert("Your message has been sent successfully!");
      
      // Reset form and stop loading
      setForm({ name: "", email: "", message: "" });
      setUserCaptcha("");
      setCaptchaCode(generateCaptcha());
    } catch (error) {
      setLoading(false);
      console.error("EmailJS Error:", error);
      alert("Something went wrong, please try again later.");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container-page">
        <TitleHeader
          title="Get in Touch – Let’s Connect"
          sub="💬 Have questions or ideas? Let’s talk! 🚀"
          description="Have a project in mind or an opportunity to discuss? Send a message and I’ll get back to you."
        />

        <div className="mt-8 flex justify-center" data-reveal>
          <SocialLinks />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <div className="surface-card p-6 md:p-8">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="flex w-full flex-col gap-5"
              >
                <div>
                  <label htmlFor="name" className="field-label">Your name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="What’s your good name?"
                    autoComplete="name"
                    className="field-input"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="field-label">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="What’s your email address?"
                    autoComplete="email"
                    className="field-input"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="field-label">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How can I help you?"
                    rows="5"
                    className="field-input resize-y"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="captcha" className="field-label">Security Check</label>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
                    <div className="flex items-stretch gap-2">
                      <div
                        className="flex select-none items-center justify-center rounded-[0.625rem] border border-line-strong bg-surface-2 px-4 py-2 font-mono font-bold tracking-[0.2em] text-heading line-through"
                      >
                        {captchaCode}
                      </div>
                      <button
                        type="button"
                        onClick={() => setCaptchaCode(generateCaptcha())}
                        className="icon-btn h-auto w-11 shrink-0"
                        aria-label="Generate a new captcha code"
                        title="Refresh code"
                      >
                        <RefreshCw className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                    <input
                      type="text"
                      id="captcha"
                      value={userCaptcha}
                      onChange={(e) => setUserCaptcha(e.target.value)}
                      placeholder="Enter code"
                      autoComplete="off"
                      className="field-input sm:flex-1"
                      required
                    />
                  </div>
                </div>

                <button type="submit" disabled={loading} className="btn btn-primary btn-lg mt-2 w-full">
                  {loading ? "Sending..." : "Send Message"}
                  {!loading && <Send className="size-4" aria-hidden="true" />}
                </button>
              </form>
            </div>
          </div>

          <div className="min-h-80 lg:col-span-7 lg:min-h-0" data-reveal data-reveal-delay="100">
            <div className="relative h-full min-h-80 w-full overflow-hidden rounded-2xl border border-line bg-surface-2 hover:cursor-grab active:cursor-grabbing">
              <ContactExperience theme={resolved} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
