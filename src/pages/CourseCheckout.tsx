import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { courses } from "@/data/courses";
import { convertUsdToInr, formatInr, formatUsdToInr } from "@/utils/currency";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  Smartphone,
  CreditCard,
  ShieldCheck,
  Building,
  CheckCircle2,
  HelpCircle,
  Sparkles
} from "lucide-react";

const paymentOptions = [
  { id: "upi", label: "UPI", description: "Pay using any UPI app", icon: Smartphone },
  { id: "card", label: "Card", description: "Credit / Debit / ATM card", icon: CreditCard },
  { id: "netbanking", label: "Netbanking", description: "Pay using your bank account", icon: Building }
];

const CourseCheckout = () => {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const course = courses.find(item => item.id === courseId);
  const [selectedOption, setSelectedOption] = useState("upi");
  const [processing, setProcessing] = useState(false);
  const [status, setStatus] = useState<"idle" | "success">("idle");

  if (!course) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <Card className="bg-slate-800 border-slate-700 p-10 text-center space-y-4">
          <h1 className="text-3xl font-semibold">Course not found</h1>
          <p className="text-slate-300">Please return to the course catalog and try again.</p>
          <Button variant="secondary" onClick={() => navigate("/courses")}>
            Go to Courses
          </Button>
        </Card>
      </div>
    );
  }

  const amount = convertUsdToInr(course.price);
  const gstAmount = Math.round(amount * 0.18);
  const totalAmount = amount + gstAmount;

  const handlePayNow = () => {
    setProcessing(true);
    setTimeout(() => {
      setStatus("success");
      setProcessing(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button className="flex items-center gap-2 text-slate-300 hover:text-white" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4" />
            Back to enrollment
          </button>
          <Badge className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 flex items-center gap-1 w-fit">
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
                  <h1 className="text-3xl font-bold">WellRoot Learning</h1>
                  <p className="text-slate-300 mt-2">{course.title}</p>
                </div>
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
                <div className="rounded-3xl bg-slate-800/60 border border-slate-700 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Course fees</span>
                    <span className="text-lg font-semibold">{formatUsdToInr(course.price)}</span>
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
                    <p className="text-sm text-slate-400">256-bit SSL secured • RBI compliant • Instant refunds</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <HelpCircle className="w-4 h-4" />
                  Need help? Reach us at support@wellroot.com
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <Card className="bg-slate-900/80 border border-slate-800 p-5 space-y-4">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Payment options</p>
                <div className="space-y-3">
                  {paymentOptions.map(option => {
                    const Icon = option.icon;
                    const isSelected = selectedOption === option.id;
                    return (
                      <button
                        key={option.id}
                        onClick={() => setSelectedOption(option.id)}
                        className={`w-full flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                          isSelected ? "border-primary bg-primary/10" : "border-slate-800 hover:border-slate-700"
                        }`}
                      >
                        <div className="w-10 h-10 rounded-2xl bg-slate-800 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-white">{option.label}</p>
                          <p className="text-sm text-slate-400">{option.description}</p>
                        </div>
                        <div className={`ml-auto h-3 w-3 rounded-full border ${isSelected ? "border-primary bg-primary" : "border-slate-500"}`} />
                      </button>
                    );
                  })}
                </div>

                {selectedOption === "upi" && (
                  <div className="space-y-2">
                    <p className="text-sm text-slate-400">Enter your UPI ID (example@upi)</p>
                    <Input className="bg-slate-950 border-slate-800 text-white" placeholder="name@upi" />
                  </div>
                )}

                {selectedOption === "card" && (
                  <div className="space-y-3">
                    <Input className="bg-slate-950 border-slate-800 text-white" placeholder="Card number" />
                    <div className="grid grid-cols-2 gap-3">
                      <Input className="bg-slate-950 border-slate-800 text-white" placeholder="MM / YY" />
                      <Input className="bg-slate-950 border-slate-800 text-white" placeholder="CVV" />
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

                <Button className="w-full text-lg" onClick={handlePayNow} disabled={processing || status === "success"}>
                  {processing ? "Processing..." : `Pay ${formatInr(totalAmount)}`}
                </Button>

                {status === "success" && (
                  <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/40 p-4 flex items-center gap-3 text-sm text-emerald-200">
                    <CheckCircle2 className="w-5 h-5" />
                    Payment successful! A confirmation has been sent to your email.
                  </div>
                )}
              </Card>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CourseCheckout;


