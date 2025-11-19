import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useNavigate, useParams } from "react-router-dom";
import { dietPlans } from "@/data/dietPlans";
import { planDetailPresets } from "@/data/planDetailPresets";
import {
  ArrowLeft,
  Star,
  Clock,
  Users,
  ChefHat,
  Flame,
  Apple,
  Activity,
  Calendar,
  CheckCircle2,
  UtensilsCrossed
} from "lucide-react";

const PlanDetails = () => {
  const navigate = useNavigate();
  const { planId } = useParams();

  const plan = dietPlans.find(item => item.id === planId);

  if (!plan) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-32 pb-20 text-center">
          <h1 className="text-4xl font-bold mb-4 text-foreground">Plan not found</h1>
          <p className="text-muted-foreground mb-8">
            The diet plan you are looking for may have been moved or no longer exists.
          </p>
          <Button onClick={() => navigate("/plans")} size="lg">
            Back to Plans
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const detail = planDetailPresets[plan.ageGroup];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <Button variant="ghost" onClick={() => navigate(-1)} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <Badge variant="secondary" className="text-sm capitalize">
              {plan.ageGroup}
            </Badge>
            <Badge className="bg-primary/10 text-primary border border-primary/20">
              {plan.duration}
            </Badge>
          </div>

          <section className="grid grid-cols-1 lg:grid-cols-[1.1fr,0.9fr] gap-10 mb-16">
            <div className="bg-gradient-to-br from-primary/10 via-background to-wellness/5 rounded-3xl p-8 shadow-hero">
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
                Signature Program
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{plan.title}</h1>
              <p className="text-xl text-muted-foreground mb-6">{detail.subtitle}</p>

              <div className="flex flex-wrap gap-3 mb-8">
                {plan.tags.map(tag => (
                  <Badge key={tag} variant="outline" className="text-sm border-primary/30 text-foreground">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="px-6" onClick={() => navigate(`/plans/${plan.id}/start`)}>
                  Start This Plan
                </Button>
                <Button size="lg" variant="outline" className="px-6" onClick={() => navigate(`/plans/${plan.id}/overview`)}>
                  View Plan Overview
                </Button>
                <Button size="lg" variant="ghost" className="px-6" onClick={() => navigate(`/plans/${plan.id}/checkout`)}>
                  Proceed to Checkout
                </Button>
              </div>
            </div>

            <div>
              <Card className="overflow-hidden border-none shadow-hero">
                <div className="h-64 w-full">
                  <img
                    src={plan.image}
                    alt={plan.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4 p-6 bg-card">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="font-semibold text-foreground">{plan.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Servings</p>
                      <p className="font-semibold text-foreground">{plan.servings} people</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Star className="w-5 h-5 text-nutrition" />
                    <div>
                      <p className="text-sm text-muted-foreground">Expert Rating</p>
                      <p className="font-semibold text-foreground">{plan.rating} / 5</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <ChefHat className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Difficulty</p>
                      <p className="font-semibold text-foreground">{plan.difficulty}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-[0.9fr,1.1fr] gap-10 mb-16">
            <Card className="p-8 bg-gradient-to-b from-primary/5 to-background border-none shadow-hero">
              <div className="flex items-center gap-3 mb-6">
                <Flame className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Macro Targets</p>
                  <h2 className="text-2xl font-bold text-foreground">Daily Nutrient Blueprint</h2>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-card text-center">
                  <p className="text-3xl font-bold text-foreground">{plan.nutrition.calories}</p>
                  <p className="text-sm text-muted-foreground">Calories</p>
                </div>
                <div className="p-4 rounded-2xl bg-card text-center">
                  <p className="text-3xl font-bold text-foreground">{plan.nutrition.protein}g</p>
                  <p className="text-sm text-muted-foreground">Protein</p>
                </div>
                <div className="p-4 rounded-2xl bg-card text-center">
                  <p className="text-3xl font-bold text-foreground">{plan.nutrition.carbs}g</p>
                  <p className="text-sm text-muted-foreground">Carbs</p>
                </div>
                <div className="p-4 rounded-2xl bg-card text-center">
                  <p className="text-3xl font-bold text-foreground">{plan.nutrition.fat}g</p>
                  <p className="text-sm text-muted-foreground">Healthy Fats</p>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                {detail.focusAreas.map(area => (
                  <div key={area.title} className="flex items-start gap-4">
                    <Apple className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="font-semibold text-foreground">{area.title}</p>
                      <p className="text-muted-foreground">{area.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8 border-none shadow-hero">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Daily Flow</p>
                  <h2 className="text-2xl font-bold text-foreground">How Each Day Looks</h2>
                </div>
              </div>
              <div className="space-y-6">
                {detail.dailyStructure.map(block => (
                  <div key={block.title} className="p-5 rounded-2xl bg-muted/60">
                    <p className="text-sm text-primary font-semibold">{block.timeframe}</p>
                    <h3 className="text-xl font-bold text-foreground">{block.title}</h3>
                    <p className="text-muted-foreground">{block.description}</p>
                  </div>
                ))}
              </div>
            </Card>
          </section>

          <section className="mb-16">
            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Chef Crafted</p>
                <h2 className="text-3xl font-bold text-foreground">Signature Meals & Rituals</h2>
              </div>
              <Badge variant="outline" className="text-sm">
                Chef-approved combinations
              </Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {detail.signatureMeals.map(meal => (
                <Card key={meal.name} className="p-6 bg-card/60 backdrop-blur border border-primary/10 shadow-hero">
                  <UtensilsCrossed className="w-6 h-6 text-primary mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">{meal.name}</h3>
                  <p className="text-muted-foreground mb-3">{meal.description}</p>
                  <p className="text-sm font-semibold text-primary">{meal.nutrition}</p>
                </Card>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-[1.2fr,0.8fr] gap-10 mb-20">
            <Card className="p-8 bg-gradient-to-r from-wellness/10 to-primary/10 border-none shadow-hero">
              <div className="flex items-center gap-3 mb-6">
                <Activity className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Results</p>
                  <h2 className="text-2xl font-bold text-foreground">Success Metrics</h2>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {detail.successMetrics.map(metric => (
                  <div key={metric.label} className="bg-card rounded-2xl p-6 text-center border border-primary/10">
                    <p className="text-3xl font-bold text-primary mb-2">{metric.value}</p>
                    <p className="font-semibold text-foreground">{metric.label}</p>
                    <p className="text-sm text-muted-foreground">{metric.description}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8 border-none shadow-hero">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Expert Tips</p>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Daily Coaching Notes</h3>
              <ul className="space-y-4">
                {detail.expertTips.map(tip => (
                  <li key={tip} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                    <p className="text-muted-foreground">{tip}</p>
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          <Card className="p-10 bg-gradient-to-r from-primary to-wellness text-white border-none shadow-hero">
            <div className="flex flex-wrap justify-between gap-6 items-center">
              <div>
                <p className="uppercase tracking-[0.4em] text-white/60 text-sm mb-2">Next Step</p>
                <h2 className="text-3xl font-bold mb-2">Personalize {plan.title}</h2>
                <p className="text-white/80 max-w-2xl">
                  Book a 15-minute call with our nutrition team to customize servings, grocery lists,
                  and supplements around your lifestyle.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" variant="secondary" className="text-primary font-semibold">
                  Book a Strategy Call
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-white border-white/70 hover:bg-white/10"
                  onClick={() => navigate("/plans")}
                >
                  Compare Plans
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PlanDetails;

