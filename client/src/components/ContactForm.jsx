import { useRef, useState } from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { sendEnquiry } from "@/api/client";
import { useCatalogue } from "@/context/CatalogueContext";
import { btn } from "@/lib/btn";

const field = "w-full border-0 border-b-2 border-sand bg-transparent px-0 py-3 text-lg text-ink outline-none transition-colors focus:border-gold";
const label = "block font-display text-2xl text-ink";

export default function ContactForm({ defaultProduct = "" }) {
  const { products } = useCatalogue();
  const submitting = useRef(false);
  const [values, setValues] = useState({ name: "", email: "", phone: "", product: defaultProduct, message: "", website: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (values.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) e.email = "Please enter a valid email address.";
    if (values.phone && !/^[+\d][\d\s-]{6,17}$/.test(values.phone.trim())) e.phone = "Please enter a valid phone number.";
    if (values.message.trim().length < 5) e.message = "Please tell us a little more.";
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (submitting.current) return;
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    submitting.current = true;
    setStatus({ type: "loading", text: "" });
    try {
      await sendEnquiry(values);
      setStatus({ type: "success", text: "Thank you. Your enquiry has been received and we will get back to you soon." });
      setValues({ name: "", email: "", phone: "", product: defaultProduct, message: "", website: "" });
    } catch (err) {
      setStatus({ type: "error", text: err?.message || "Something went wrong. Please try again." });
    } finally {
      submitting.current = false;
    }
  };

  const err = (k) => errors[k] && <p className="mt-1 text-sm text-clay" role="alert">{errors[k]}</p>;
  return (
    <form onSubmit={submit} noValidate className="space-y-8">
      <div className="hidden" aria-hidden="true">
        <label>Website<input tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} /></label>
      </div>
      <div><label className={label} htmlFor="name">Full Name *</label><input id="name" maxLength={100} className={field} value={values.name} onChange={set("name")} autoComplete="name" />{err("name")}</div>
      <div className="grid gap-8 md:grid-cols-2">
        <div><label className={label} htmlFor="email">Email Address *</label><input id="email" maxLength={200} type="email" className={field} value={values.email} onChange={set("email")} autoComplete="email" />{err("email")}</div>
        <div><label className={label} htmlFor="phone">Phone Number</label><input id="phone" maxLength={30} type="tel" className={field} value={values.phone} onChange={set("phone")} autoComplete="tel" />{err("phone")}</div>
      </div>
      <div>
        <label className={label} htmlFor="product">Product of Interest</label>
        <select id="product" className={field} value={values.product} onChange={set("product")}>
          <option value="">General enquiry</option>
          {products.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
        </select>
      </div>
      <div>
        <label className={label} htmlFor="message">
          Message *
        </label>

        <textarea
          id="message"
          maxLength={2000}
          rows={4}
          className={`${field} h-[120px] resize-none overflow-y-auto`}
          value={values.message}
          onChange={set("message")}
        />

        {err("message")}
      </div>
      <button type="submit" disabled={status.type === "loading"} className={`${btn("dark")} w-full disabled:opacity-60 md:w-auto`}>
        {status.type === "loading" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending</> : "Send Enquiry"}
      </button>
      {status.type === "success" && <p className="flex items-start gap-2 text-ink" role="status"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />{status.text}</p>}
      {status.type === "error" && <p className="flex items-start gap-2 text-clay" role="alert"><AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />{status.text}</p>}
    </form>
  );
}
