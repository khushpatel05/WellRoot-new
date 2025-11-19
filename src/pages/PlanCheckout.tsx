import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { dietPlans } from "@/data/dietPlans";
import { convertUsdToInr, formatInr, formatUsdToInr } from "@/utils/currency";
import { ArrowLeft, ShieldCheck, Sparkles, Smartphone, CreditCard, Building, CheckCircle2, HelpCircle } from "lucide-react";

const paymentOptions = [
  { id: "upi", label: "UPI", description: "Pay using any UPI app", icon: Smartphone },
  { id: "card", label: "Card", description: "Credit / Debit card", icon: CreditCard },
  { id: "netbanking", label: "Netbanking", description: "Secure bank transfer", icon: Building }
];

const PlanCheckout = () => {
  const { planId } = useParams();
  const navigate = useNavigate();
  const plan = dietPlans.find(item => item.id === planId);

  const [selectedOption, setSelectedOption] = useState("upi");
  const [processing, setProcessing] = useState(false);
  const [status, setStatus] = useState<"idle" | "success">("idle");

  if (!plan) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <Card className="bg-slate-800 border-slate-700 p-10 text-center space-y-4">
          <h1 className="text-3xl font-semibold">Plan not found</h1>
          <p className="text-slate-300">Please return to the plan overview and try again.</p>
          <Button variant="secondary" onClick={() => navigate("/plans")}>
            Go to Plans
          </Button>
        </Card>
      </div>
    );
  }

  const baseAmount = convertUsdToInr(plan.price);
  const gstAmount = Math.round(baseAmount * 0.18);
  const totalAmount = baseAmount + gstAmount;

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setStatus("success");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <main className="py-16 px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button className="flex items-center gap-2 text-slate-300 hover:text-white" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-4 h-4" />
              Back to overview
            </button>
            <Badge className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" />
              Razorpay Secure
            </Badge>
          </div>

          <Card className="bg-slate-900 border border-slate-800 p-6 md:p-10 shadow-hero">
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr,0.85fr] gap-10">
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Merchant</p>
                    <h1 className="text-3xl font-bold">WellRoot Nutrition</h1>
                    <p className="text-slate-300 mt-2">{plan.title}</p>
                  </div>
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
                <div className="rounded-3xl bg-slate-800/60 border border-slate-700 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Plan fees</span>
                    <span className="text-lg font-semibold">{formatUsdToInr(plan.price)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">GST (18%)</span>
                    <span>{formatInr(gstAmount)}</span>
                  </div>
                  <div className="border-t border-slate-700 pt-3 flex items-center justify-between">
                    <span className="text-slate-200 text-lg">Total payable</span>
                    <span className="text-2xl font-bold text-primary">{formatInr(totalAmount)}</span>
                  </div>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-300" />
                    <div>
                      <p className="font-semibold">Protected payments</p>
                      <p className="text-sm text-slate-400">RBI compliant • PCI DSS certified • Instant refunds</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-400">
                    <HelpCircle className="w-4 h-4" />
                    Need help? support@wellroot.com
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <Card className="bg-slate-900/80 border border-slate-800 p-5 space-y-4">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Payment options</p>
                  <div className="space-y-3">
                    {paymentOptions.map(option => {
                      const Icon = option.icon;
                      const selected = selectedOption === option.id;
                      return (
                        <button
                          key={option.id}
                          onClick={() => setSelectedOption(option.id)}
                          className={`w-full flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                            selected ? "border-primary bg-primary/10" : "border-slate-800 hover:border-slate-700"
                          }`}
                        >
                          <div className="w-10 h-10 rounded-2xl bg-slate-800 flex items-center justify-center">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold text-white">{option.label}</p>
                            <p className="text-sm text-slate-400">{option.description}</p>
                          </div>
                          <span className={`ml-auto h-3 w-3 rounded-full border ${selected ? "border-primary bg-primary" : "border-slate-500"}`} />
                        </button>
                      );
                    })}
                  </div>

                  {selectedOption === "upi" && (
                    <div className="space-y-2">
                      <p className="text-sm text-slate-400">Enter your UPI ID (example@upi)</p>
                      <input
                        className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                        placeholder="name@upi"
                      />
                    </div>
                  )}

                  {selectedOption === "card" && (
                    <div className="space-y-3">
                      <input
                        className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-sm"
                        placeholder="Card number"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input className="rounded-xl bg-slate-950 border border-slate-800 p-3 text-sm" placeholder="MM / YY" />
                        <input className="rounded-xl bg-slate-950 border border-slate-800 p-3 text-sm" placeholder="CVV" />
                      </div>
                    </div>
                  )}

                  {selectedOption === "netbanking" && (
                    <div className="space-y-2">
                      <p className="text-sm text-slate-400">Select your bank</p>
                      <select className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40">
                        <option>HDFC Bank</option>
                        <option>ICICI Bank</option>
                        <option>Axis Bank</option>
                        <option>SBI</option>
                        <option>Kotak Mahindra</option>
                      </select>
                    </div>
                  )}

                  <Button className="w-full text-lg" onClick={handlePay} disabled={processing || status === "success"}>
                    {processing ? "Processing..." : `Pay ${formatInr(totalAmount)}`}
                  </Button>

                  {status === "success" && (
                    <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/40 p-4 flex items-center gap-3 text-sm text-emerald-200">
                      <CheckCircle2 className="w-5 h-5" />
                      Payment successful! A confirmation email is on its way.
                    </div>
                  )}
                </Card>
              </div>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PlanCheckout;


