import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useNavigate, useParams } from "react-router-dom";
import { dietPlans, type DietPlan } from "@/data/dietPlans";
import {
  ClipboardCheck,
  Calendar,
  NotebookPen,
  Utensils,
  ListChecks,
  PhoneCall,
  Sparkles,
  HeartPulse,
  Target,
  AlarmClock,
  Leaf
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { personalizationAPI } from "@/lib/api";

type StartPlanConfig = {
  launchMessage: string;
  readiness: string[];
  groceryEssentials: { title: string; items: string[] }[];
  weeklyFocus: { anchor: string; focus: string; ritual: string }[];
  coachingAngles: string[];
  ritualName: string;
};

const startPlanConfigs: Record<DietPlan["ageGroup"], StartPlanConfig> = {
  toddlers: {
    launchMessage: "Gentle textures, playful colors, and routine-friendly plates for curious eaters.",
    readiness: [
      "Prep finger-food portions for the first 3 days",
      "Confirm allergen schedule with pediatrician",
      "Set reminders for water + probiotic servings",
      "Print or pin feeding cues for caregivers"
    ],
    groceryEssentials: [
      { title: "Produce Rainbow", items: ["Blueberries", "Mango cubes", "Steamed carrots", "Spinach", "Avocado"] },
      { title: "Protein Staples", items: ["Soft-scrambled eggs", "Shredded chicken", "Salmon flakes", "Greek yogurt"] },
      { title: "Healthy Fats", items: ["Chia seeds", "Flax meal", "Olive oil spray", "Nut butter (age-safe)"] }
    ],
    weeklyFocus: [
      { anchor: "Mon", focus: "Color exploration", ritual: "Serve new color first" },
      { anchor: "Wed", focus: "Texture practice", ritual: "Offer two bite sizes" },
      { anchor: "Fri", focus: "Family table", ritual: "Mirror adult plates" }
    ],
    coachingAngles: [
      "Keep snacks 2 hours away from meals for true appetite.",
      "Narrate food colors and textures to build curiosity.",
      "Allow safe mess—sensory play improves acceptance."
    ],
    ritualName: "Playful Plate Ritual"
  },
  children: {
    launchMessage: "School-day fuel, immune support, and confident lunchbox wins.",
    readiness: [
      "Batch cook grains and lean proteins on Sunday",
      "Print lunchbox menu for the week",
      "Sync snack timing with after-school activities",
      "Prep hydration reminders in bottles"
    ],
    groceryEssentials: [
      { title: "Smart Carbs", items: ["Quinoa", "Sweet potatoes", "Whole-grain wraps", "Overnight oats jars"] },
      { title: "Power Produce", items: ["Bell peppers", "Berries", "Mini cucumbers", "Mandarins"] },
      { title: "Fun Extras", items: ["Greek yogurt tubes", "Homemade trail mix", "Hummus cups"] }
    ],
    weeklyFocus: [
      { anchor: "Mon", focus: "Brain breakfast", ritual: "Omega-3 boost smoothie" },
      { anchor: "Thu", focus: "Lunchbox variety", ritual: "New dip or wrap style" },
      { anchor: "Sat", focus: "Family cook-along", ritual: "Kids lead dinner prep" }
    ],
    coachingAngles: [
      "Pair fruits with protein to slow sugar spikes.",
      "Offer two veggie options, let them choose one.",
      "Keep grab-and-go snacks at kid-eye level."
    ],
    ritualName: "Lunchbox Hero Ritual"
  },
  teenagers: {
    launchMessage: "Performance-ready macros, hormone balance, and independent prep confidence.",
    readiness: [
      "Stock high-protein staples and shaker bottles",
      "Map meals around training/study windows",
      "Pre-log sleep targets for accountability",
      "Prep anti-inflammatory spice blends"
    ],
    groceryEssentials: [
      { title: "Protein Power", items: ["Salmon", "Chicken thighs", "Tempeh", "Greek yogurt", "Protein powder"] },
      { title: "Smart Carbs", items: ["Farro", "Soba noodles", "Sweet potatoes", "Sprouted bread"] },
      { title: "Recovery Boosters", items: ["Turmeric", "Ginger", "Dark berries", "Leafy greens"] }
    ],
    weeklyFocus: [
      { anchor: "Tue", focus: "Strength day fueling", ritual: "Carb-load lunch + protein snack" },
      { anchor: "Thu", focus: "Hormone harmony", ritual: "Omega-3 rich dinner" },
      { anchor: "Sun", focus: "Prep & reflect", ritual: "Batch cook + journal wins" }
    ],
    coachingAngles: [
      "Anchor 30g of protein at breakfast for muscle repair.",
      "Sip electrolytes on double-training days.",
      "Stack magnesium-rich foods before bedtime."
    ],
    ritualName: "Performance Prime Ritual"
  },
  adults: {
    launchMessage: "Longevity-focused meals with metabolic balance, gut support, and joyful ritual.",
    readiness: [
      "Plan grocery delivery for seasonal produce",
      "Schedule Sunday mise en place session",
      "Sync fasting/eating windows with calendar",
      "Decide primary biomarker to track first"
    ],
    groceryEssentials: [
      { title: "Foundational Produce", items: ["Leafy greens", "Cruciferous mix", "Citrus trio", "Heirloom tomatoes"] },
      { title: "Protein & Fats", items: ["Wild salmon", "Lentils", "Chickpeas", "Extra-virgin olive oil"] },
      { title: "Flavor Elevators", items: ["Fresh herbs", "Tahini", "Capers", "Fermented veggies"] }
    ],
    weeklyFocus: [
      { anchor: "Mon", focus: "Metabolic reset", ritual: "Blood-sugar friendly breakfast" },
      { anchor: "Wed", focus: "Gut nourishment", ritual: "Fermented add-on + fibers" },
      { anchor: "Sun", focus: "Joyful feast", ritual: "Slow meal with gratitude practice" }
    ],
    coachingAngles: [
      "Hydrate before caffeine to reduce cortisol spikes.",
      "Combine cruciferous veggies with citrus for detox pathways.",
      "Close kitchen 2 hours before bed for sleep quality."
    ],
    ritualName: "Longevity Flow Ritual"
  }
};

type StartPlanFormState = {
  startDate: string;
  goalFocus: string;
  activityWindow: string;
  mealStructure: string;
  nonNegotiables: string;
  coachingPreferences: string[];
};

const createInitialFormState = (): StartPlanFormState => ({
  startDate: "",
  goalFocus: "",
  activityWindow: "",
  mealStructure: "",
  nonNegotiables: "",
  coachingPreferences: []
});

const StartPlan = () => {
  const navigate = useNavigate();
  const { planId } = useParams();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const plan = dietPlans.find(item => item.id === planId);
  const [formState, setFormState] = useState<StartPlanFormState>(() => createInitialFormState());

  useEffect(() => {
    setFormState(createInitialFormState());
  }, [planId]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!plan) {
      return;
    }

    if (!formState.startDate || !formState.goalFocus || !formState.activityWindow || !formState.mealStructure) {
      toast({
        variant: "destructive",
        title: "Missing details",
        description: "Please fill in all required fields before submitting."
      });
      return;
    }

    try {
      setSubmitting(true);
      await personalizationAPI.submit({
        planId: plan.id,
        planTitle: plan.title,
        ageGroup: plan.ageGroup,
        startDate: formState.startDate,
        goalFocus: formState.goalFocus,
        activityWindow: formState.activityWindow,
        mealStructure: formState.mealStructure,
        nonNegotiables: formState.nonNegotiables,
        coachingPreferences: formState.coachingPreferences
      });

      toast({
        title: "Blueprint saved",
        description: "Your personalization has been shared with our nutrition team."
      });
      setFormState(createInitialFormState());
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong.";
      toast({
        variant: "destructive",
        title: "Unable to save",
        description: message
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!plan) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-32 pb-20 text-center">
          <h1 className="text-4xl font-bold mb-4 text-foreground">Plan not found</h1>
          <p className="text-muted-foreground mb-8">
            The plan you tried to start is unavailable. Please return to the plans library.
          </p>
          <Button onClick={() => navigate("/plans")} size="lg">
            Browse Plans
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const config = startPlanConfigs[plan.ageGroup];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 space-y-16">
          <section className="grid grid-cols-1 lg:grid-cols-[1.2fr,0.8fr] gap-10">
            <Card className="p-8 bg-gradient-to-br from-primary/10 via-background to-wellness/10 border-none shadow-hero">
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3">
                Launch Toolkit
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Start {plan.title}
              </h1>
              <p className="text-xl text-muted-foreground mb-6">
                {config.launchMessage}
              </p>
              <div className="flex flex-wrap gap-3 mb-6">
                <Badge variant="secondary" className="capitalize">
                  {plan.ageGroup}
                </Badge>
                <Badge variant="outline">{plan.duration}</Badge>
                <Badge variant="outline">{plan.servings} servings</Badge>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="px-6" onClick={() => navigate(`/plans/${plan.id}/overview`)}>
                  View Plan Overview
                </Button>
                <Button size="lg" variant="outline" className="px-6" onClick={() => navigate("/plans")}>
                  Switch Plan
                </Button>
              </div>
            </Card>

            <Card className="p-6 border-none shadow-hero">
              <div className="flex items-center gap-3 mb-5">
                <ClipboardCheck className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Week Zero</p>
                  <h2 className="text-2xl font-bold text-foreground">Readiness Checklist</h2>
                </div>
              </div>
              <ul className="space-y-4">
                {config.readiness.map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                    <p className="text-muted-foreground">{item}</p>
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-[1.1fr,0.9fr] gap-10">
            <Card className="p-8 border-none shadow-hero">
              <div className="flex items-center gap-3 mb-6">
                <NotebookPen className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Personalization</p>
                  <h2 className="text-2xl font-bold text-foreground">Tailor Your Blueprint</h2>
                </div>
              </div>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="start-date">Target Start Date</Label>
                    <Input
                      id="start-date"
                      type="date"
                      required
                      value={formState.startDate}
                      onChange={event => setFormState(prev => ({ ...prev, startDate: event.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goal-focus">Primary Focus</Label>
                    <Select
                      value={formState.goalFocus || undefined}
                      onValueChange={value => setFormState(prev => ({ ...prev, goalFocus: value }))}
                    >
                      <SelectTrigger id="goal-focus">
                        <SelectValue placeholder="Choose focus" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="energy">Sustain all-day energy</SelectItem>
                        <SelectItem value="performance">Boost performance</SelectItem>
                        <SelectItem value="recovery">Accelerate recovery</SelectItem>
                        <SelectItem value="mindful">Build mindful habits</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="activity-window">Movement / Activity Window</Label>
                    <Select
                      value={formState.activityWindow || undefined}
                      onValueChange={value => setFormState(prev => ({ ...prev, activityWindow: value }))}
                    >
                      <SelectTrigger id="activity-window">
                        <SelectValue placeholder="Select window" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">Morning sessions</SelectItem>
                        <SelectItem value="midday">Midday boost</SelectItem>
                        <SelectItem value="evening">Evening workouts</SelectItem>
                        <SelectItem value="variable">Rotating schedule</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="meal-structure">Preferred Meal Structure</Label>
                    <Select
                      value={formState.mealStructure || undefined}
                      onValueChange={value => setFormState(prev => ({ ...prev, mealStructure: value }))}
                    >
                      <SelectTrigger id="meal-structure">
                        <SelectValue placeholder="Select structure" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3meal">3 meals + smart snacks</SelectItem>
                        <SelectItem value="4mini">4 mini meals</SelectItem>
                        <SelectItem value="intermittent">Time-restricted eating</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="non-negotiables">Your Non-Negotiables</Label>
                  <Textarea
                    id="non-negotiables"
                    placeholder="List dietary needs, cultural essentials, or must-have ingredients."
                    rows={4}
                    value={formState.nonNegotiables}
                    onChange={event => setFormState(prev => ({ ...prev, nonNegotiables: event.target.value }))}
                  />
                </div>
                <div>
                  <Label className="mb-3 block">Add-on Coaching</Label>
                  <div className="grid md:grid-cols-2 gap-4">
                    {config.coachingAngles.map(angle => (
                      <label key={angle} className="flex items-start gap-3 rounded-2xl border border-muted p-4 cursor-pointer">
                        <Checkbox
                          className="mt-1"
                          checked={formState.coachingPreferences.includes(angle)}
                          onCheckedChange={checked => {
                            setFormState(prev => {
                              const isChecked = checked === true;
                              const next = isChecked
                                ? [...new Set([...prev.coachingPreferences, angle])]
                                : prev.coachingPreferences.filter(item => item !== angle);
                              return { ...prev, coachingPreferences: next };
                            });
                          }}
                        />
                        <span className="text-sm text-muted-foreground">{angle}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <Button type="submit" size="lg" className="w-full md:w-auto" disabled={submitting}>
                  {submitting ? "Saving..." : "Generate Kickoff Checklist"}
                </Button>
              </form>
            </Card>

            <Card className="p-8 border-none shadow-hero bg-muted/40">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-5 h-5 text-primary" />
                <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Weekly Rhythm</p>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-6">{config.ritualName}</h3>
              <div className="space-y-5">
                {config.weeklyFocus.map(block => (
                  <div key={block.anchor} className="p-4 rounded-2xl bg-card border border-primary/10">
                    <p className="text-xs uppercase tracking-[0.3em] text-primary">{block.anchor}</p>
                    <h4 className="text-lg font-semibold text-foreground">{block.focus}</h4>
                    <p className="text-sm text-muted-foreground">{block.ritual}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <AlarmClock className="w-4 h-4 text-primary" />
                  Lock recurring reminders in your calendar today.
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Target className="w-4 h-4 text-primary" />
                  Attach each ritual to an existing daily habit.
                </div>
              </div>
            </Card>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <Card className="p-8 border-none shadow-hero">
              <div className="flex items-center gap-3 mb-6">
                <Utensils className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Provisioning</p>
                  <h2 className="text-2xl font-bold text-foreground">Smart Grocery Blueprint</h2>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {config.groceryEssentials.map(section => (
                  <div key={section.title} className="rounded-2xl bg-muted/50 p-4">
                    <p className="text-sm font-semibold text-foreground mb-3">{section.title}</p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {section.items.map(item => (
                        <li key={item} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8 border-none shadow-hero bg-gradient-to-br from-wellness/10 to-primary/5">
              <div className="flex items-center gap-3 mb-4">
                <ListChecks className="w-5 h-5 text-primary" />
                <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Accountability</p>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Daily Snapshot</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Morning Intention</p>
                    <p className="text-sm text-muted-foreground">Journal one sentence about how you want to feel today.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <HeartPulse className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Biomarker Log</p>
                    <p className="text-sm text-muted-foreground">Track energy (1-5) and digestion after your main meals.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Leaf className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Plate Audit</p>
                    <p className="text-sm text-muted-foreground">Snap a quick photo for the end-of-day reflection.</p>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-[1.2fr,0.8fr] gap-10">
            <Card className="p-8 border-none shadow-hero">
              <div className="flex items-center gap-3 mb-6">
                <PhoneCall className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Support Pod</p>
                  <h2 className="text-2xl font-bold text-foreground">Guided Resources</h2>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Kickoff Call",
                    description: "15-minute alignment with our nutrition strategist to fine-tune macros."
                  },
                  {
                    title: "Grocery Walkthrough",
                    description: "Annotated list + substitution guide for seasonal availability."
                  },
                  {
                    title: "Meal Prep Studio",
                    description: "Video library showing batch cooking moves and plating inspiration."
                  },
                  {
                    title: "Accountability Loop",
                    description: "Weekly check-in template with metrics that matter for this plan."
                  }
                ].map(resource => (
                  <Card key={resource.title} className="p-5 bg-muted/40 border border-primary/10">
                    <p className="text-lg font-semibold text-foreground mb-2">{resource.title}</p>
                    <p className="text-sm text-muted-foreground">{resource.description}</p>
                  </Card>
                ))}
              </div>
            </Card>

            <Card className="p-8 border-none shadow-hero bg-gradient-to-r from-primary to-wellness text-white">
              <p className="text-sm uppercase tracking-[0.4em] text-white/70 mb-2">Final Prep</p>
              <h2 className="text-3xl font-bold mb-3">Lock In Day One</h2>
              <p className="text-white/80 mb-6">
                Choose your start date, invite accountability partners, and add the core rituals to your shared calendar.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button variant="secondary" className="text-primary font-semibold" onClick={() => navigate(`/plans/${plan.id}`)}>
                  Review Meal Flow
                </Button>
                <Button variant="outline" className="text-white border-white/70 hover:bg-white/10" onClick={() => navigate("/courses")}>
                  Add Coaching Course
                </Button>
              </div>
            </Card>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default StartPlan;

