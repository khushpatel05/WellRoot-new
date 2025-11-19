import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { courses, type Course } from "@/data/courses";
import { formatUsdToInr } from "@/utils/currency";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  PlayCircle,
  BookOpen,
  Users,
  Star,
  Calendar,
  Award,
  ClipboardList,
  GraduationCap,
  MessageCircle,
  ShieldCheck,
  CreditCard,
  CheckCircle2,
  Sparkles,
  Laptop,
  Clock
} from "lucide-react";
import { FormEvent } from "react";

type EnrollmentPreset = {
  highlights: { title: string; description: string }[];
  curriculum: { week: string; focus: string; modules: string[] }[];
  bonuses: string[];
  guarantees: string[];
  coachingTouchpoints: string[];
};

const presetByLevel: Record<Course["level"], EnrollmentPreset> = {
  Beginner: {
    highlights: [
      { title: "Foundational Lessons", description: "Bite-sized modules with printable cheat sheets and checklists." },
      { title: "Live Support", description: "Weekly office hours with the instructor for direct Q&A." },
      { title: "Parent Community", description: "Private group of parents sharing wins, templates, and swaps." }
    ],
    curriculum: [
      { week: "Week 1", focus: "Nutrition Essentials", modules: ["Macro basics simplified", "Reading food labels", "Kitchen reset routine"] },
      { week: "Week 2", focus: "Meal Planning", modules: ["Portion guide by age", "Lunchbox frameworks", "Weekly batch prep"] },
      { week: "Week 3", focus: "Habit Building", modules: ["Picky eater psychology", "Snack strategy", "Family rituals"] },
      { week: "Week 4", focus: "Confidence & Momentum", modules: ["Testing new recipes", "Tracking progress", "Celebration plan"] }
    ],
    bonuses: [
      "Downloadable meal templates",
      "Pediatric-approved grocery list",
      "Stress-free morning routine guide"
    ],
    guarantees: [
      "7-day satisfaction guarantee",
      "Lifetime access to updated modules"
    ],
    coachingTouchpoints: [
      "Monday kickstart email",
      "Midweek accountability nudge",
      "Friday reflection template"
    ]
  },
  Intermediate: {
    highlights: [
      { title: "Performance Blueprints", description: "Timing strategies for training, recovery, and academics." },
      { title: "Expert Panels", description: "Guest sessions with sports nutritionists and mindset coaches." },
      { title: "Data-Driven Tools", description: "Custom tracker to visualize macros, sleep, and performance." }
    ],
    curriculum: [
      { week: "Week 1", focus: "Energy Systems", modules: ["Advanced macro ratios", "Hydration mastery", "Hormone harmony"] },
      { week: "Week 2", focus: "Training Days", modules: ["Pre/post workout fuel", "Tournament readiness", "Travel nutrition"] },
      { week: "Week 3", focus: "Recovery Protocols", modules: ["Anti-inflammatory meals", "Sleep stacking", "Stress shields"] },
      { week: "Week 4", focus: "Competition Edge", modules: ["Peak week plan", "Mindset and focus", "Continuous improvement"] },
      { week: "Week 5", focus: "Performance Labs", modules: ["Case studies", "Coach feedback loop", "Metric mapping"] },
      { week: "Week 6", focus: "Integration", modules: ["Seasonal adjustments", "Goal recalibration", "Long-term roadmap"] }
    ],
    bonuses: [
      "Performance smoothie matrix",
      "Athlete grocery budget planner",
      "Mindset audio warmups"
    ],
    guarantees: [
      "Progress promise: see measurable change or join another cohort free",
      "Lifetime replay access"
    ],
    coachingTouchpoints: [
      "Bi-weekly live labs",
      "On-demand chat support",
      "Shared performance dashboard"
    ]
  },
  Advanced: {
    highlights: [
      { title: "Longevity Labs", description: "Deep dives into biomarkers, inflammation cycles, and graceful aging." },
      { title: "Chef-Led Kitchens", description: "HD cooking demos with advanced techniques and plating." },
      { title: "Personalized Metrics", description: "Guided biomarker tracking template with interpretation sessions." }
    ],
    curriculum: [
      { week: "Week 1", focus: "Metabolic Reset", modules: ["Cellular nutrition", "Circadian eating", "Mindful fasting windows"] },
      { week: "Week 2", focus: "Gut & Hormone Balance", modules: ["Microbiome nourishment", "Stress modulation", "Adaptogens"] },
      { week: "Week 3", focus: "Protective Cooking", modules: ["Anti-inflammatory culinary lab", "Herbology", "Flavor architecture"] },
      { week: "Week 4", focus: "Advanced Recovery", modules: ["Sleep sanctuaries", "Motion pairing", "Breathwork"] },
      { week: "Week 5", focus: "Longevity Metrics", modules: ["Bloodwork literacy", "Digital biomarkers", "Data calibration"] },
      { week: "Week 6", focus: "Integration", modules: ["Seasonal resets", "Travel protocols", "Legacy ritual planning"] },
      { week: "Week 7", focus: "Optimization", modules: ["Personal chef hacks", "Supplement stacking", "Accountability pods"] },
      { week: "Week 8", focus: "Celebration Lab", modules: ["Signature feast", "Reflection studio", "Future blueprint"] }
    ],
    bonuses: [
      "Chef-curated cookbook",
      "Longevity lab tracker",
      "VIP invite to quarterly retreats"
    ],
    guarantees: [
      "90-day results guarantee",
      "Concierge support throughout"
    ],
    coachingTouchpoints: [
      "Private Voxer channel",
      "Monthly 1:1 with strategist",
      "Biometric review sessions"
    ]
  }
};

const EnrollCourse = () => {
  const navigate = useNavigate();
  const { courseId } = useParams();

  const course = courses.find(item => item.id === courseId);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Future integration: hook into payment or CRM
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-32 pb-20 text-center">
          <h1 className="text-4xl font-bold mb-4 text-foreground">Course not found</h1>
          <p className="text-muted-foreground mb-8">
            The course you’re trying to enroll in is unavailable. Please return to the course catalog.
          </p>
          <Button onClick={() => navigate("/courses")} size="lg">
            View Courses
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const preset = presetByLevel[course.level];
  const formattedPrice = formatUsdToInr(course.price);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 space-y-16">
          <section className="grid grid-cols-1 lg:grid-cols-[1.2fr,0.8fr] gap-10 items-stretch">
            <Card className="p-8 bg-gradient-to-br from-primary/10 via-background to-wellness/10 border-none shadow-hero">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="flex items-center gap-2 px-3">
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </Button>
                <Badge variant="secondary">{course.category}</Badge>
                <Badge className="bg-primary/10 text-primary border border-primary/30">
                  {course.level}
                </Badge>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Enroll in {course.title}
              </h1>
              <p className="text-xl text-muted-foreground mb-6">
                {course.description}
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <PlayCircle className="w-5 h-5 text-primary" />
                  {course.lessons} lessons
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-5 h-5 text-primary" />
                  {course.duration}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="w-5 h-5 text-primary" />
                  {course.students}+ learners
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {preset.highlights.map(highlight => (
                  <div key={highlight.title} className="rounded-3xl border border-primary/20 bg-card/60 p-5">
                    <p className="text-sm uppercase tracking-[0.3em] text-primary mb-2">
                      {highlight.title}
                    </p>
                    <p className="text-sm text-muted-foreground">{highlight.description}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="overflow-hidden border-none shadow-hero">
              <div className="h-56 w-full">
                <img src={course.image} alt={course.title} className="h-full w-full object-cover" />
              </div>
              <div className="p-6 space-y-4 bg-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-primary">{formattedPrice}</p>
                    <p className="text-xs text-muted-foreground">Inclusive of GST</p>
                  </div>
                  <Badge variant="outline" className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 text-nutrition" /> {course.rating}
                  </Badge>
                </div>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-4 h-4 text-primary" />
                    Access to all modules & updates
                  </div>
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    Certificate of completion
                  </div>
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-4 h-4 text-primary" />
                    {preset.guarantees[0]}
                  </div>
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-4 h-4 text-primary" />
                    Secure checkout powered by Razorpay
                  </div>
                </div>
                <Button size="lg" className="w-full" onClick={() => navigate(`/courses/${course.id}/checkout`)}>
                  Proceed to Checkout
                </Button>
              </div>
            </Card>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-[1.05fr,0.95fr] gap-10">
            <Card className="p-8 border-none shadow-hero">
              <div className="flex items-center gap-3 mb-6">
                <ClipboardList className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Curriculum Map</p>
                  <h2 className="text-2xl font-bold text-foreground">Weekly Learning Journey</h2>
                </div>
              </div>
              <div className="space-y-5">
                {preset.curriculum.map(week => (
                  <Card key={week.week} className="p-5 bg-muted/50 border border-primary/10">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs uppercase tracking-[0.3em] text-primary">{week.week}</p>
                      <Badge variant="outline">{week.focus}</Badge>
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {week.modules.map(module => (
                        <li key={module} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {module}
                        </li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </div>
            </Card>

            <Card className="p-8 border-none shadow-hero bg-muted/40">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-5 h-5 text-primary" />
                <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Instructor</p>
              </div>
              <h3 className="text-2xl font-bold text-foreground">{course.instructor}</h3>
              <p className="text-muted-foreground mb-6">
                {course.level === "Beginner" && "Pediatric nutritionist with 15 years of experience coaching families."}
                {course.level === "Intermediate" && "Performance nutrition coach trusted by collegiate teams and national athletes."}
                {course.level === "Advanced" && "Functional medicine doctor pioneering longevity-forward culinary medicine."}
              </p>
              <div className="space-y-4">
                {preset.coachingTouchpoints.map(touchpoint => (
                  <div key={touchpoint} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1" />
                    <p className="text-sm text-muted-foreground">{touchpoint}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-3xl bg-card p-6 border border-primary/10 space-y-4">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  DM the instructor inside the community hub
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Laptop className="w-5 h-5 text-primary" />
                  Lessons available on desktop, tablet, and mobile
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Clock className="w-5 h-5 text-primary" />
                  Average commitment: 2.5 hrs/week
                </div>
              </div>
            </Card>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-[0.9fr,1.1fr] gap-10">
            <Card className="p-8 border-none shadow-hero">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Bonuses</p>
                  <h2 className="text-2xl font-bold text-foreground">Included Resources</h2>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {preset.bonuses.map(bonus => (
                  <Card key={bonus} className="p-5 bg-muted/50 border border-primary/10">
                    <p className="font-semibold text-foreground">{bonus}</p>
                    <p className="text-sm text-muted-foreground">Instantly available once you enroll.</p>
                  </Card>
                ))}
              </div>
            </Card>

            <Card className="p-8 border-none shadow-hero bg-gradient-to-br from-primary/15 to-wellness/10">
              <div className="flex items-center gap-3 mb-4">
                <ClipboardList className="w-5 h-5 text-primary" />
                <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Secure Enrollment</p>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Reserve Your Seat</h3>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <Label htmlFor="full-name">Full Name</Label>
                  <Input id="full-name" placeholder="Enter your full name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="you@email.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Time Zone</Label>
                  <Select>
                    <SelectTrigger id="timezone">
                      <SelectValue placeholder="Select time zone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pst">Pacific (PST)</SelectItem>
                      <SelectItem value="est">Eastern (EST)</SelectItem>
                      <SelectItem value="gmt">GMT / UK</SelectItem>
                      <SelectItem value="ist">India (IST)</SelectItem>
                      <SelectItem value="aet">Australia (AET)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="intent">Primary Intent</Label>
                  <Textarea id="intent" rows={4} placeholder="Tell us what you want to achieve in this course." />
                </div>
                <label className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Checkbox className="mt-1" />
                  I agree to the community guidelines and consent to receive course updates.
                </label>
                <Button type="submit" size="lg" className="w-full">
                  Submit Enrollment Interest
                </Button>
              </form>
            </Card>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default EnrollCourse;


