import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useNavigate, useParams } from "react-router-dom";
import { dietPlans } from "@/data/dietPlans";
import { planDetailPresets } from "@/data/planDetailPresets";
import { formatUsdToInr } from "@/utils/currency";
import { ArrowLeft, Star, Users, ChefHat, Calendar, CheckCircle2, Sparkles } from "lucide-react";

const PlanOverview = () => {
  const navigate = useNavigate();
  const { planId } = useParams();

  const plan = dietPlans.find(item => item.id === planId);

  if (!plan) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-32 pb-20 text-center">
          <h1 className="text-4xl font-bold mb-4 text-foreground">Plan overview unavailable</h1>
          <p className="text-muted-foreground mb-8">
            The plan you’re trying to preview could not be found. Please head back to the plans library.
          </p>
          <Button onClick={() => navigate("/plans")} size="lg">
            Browse Plans
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const detail = planDetailPresets[plan.ageGroup];
  const price = formatUsdToInr(plan.price);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 space-y-12">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <Button variant="ghost" onClick={() => navigate(-1)} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <Badge variant="secondary" className="capitalize">
              {plan.ageGroup}
            </Badge>
            <Badge variant="outline">{plan.duration}</Badge>
          </div>

          <section className="grid grid-cols-1 lg:grid-cols-[1.2fr,0.8fr] gap-10">
            <Card className="p-10 bg-gradient-to-br from-primary/10 via-background to-wellness/10 border-none shadow-hero space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground mb-2">Plan Overview</p>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground">{plan.title}</h1>
                <p className="text-lg text-muted-foreground mt-4 max-w-3xl">{plan.description}</p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Badge className="bg-primary/10 text-primary border border-primary/20 flex items-center gap-2">
                  <Star className="w-4 h-4 text-nutrition" /> {plan.rating} / 5
                </Badge>
                <Badge variant="outline" className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" /> {plan.servings} servings
                </Badge>
                <Badge variant="outline" className="flex items-center gap-2">
                  <ChefHat className="w-4 h-4 text-primary" /> {plan.difficulty}
                </Badge>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="rounded-3xl bg-card/70 border border-primary/20 p-6">
                  <p className="text-sm text-muted-foreground mb-2">Investment</p>
                  <p className="text-4xl font-bold text-primary">{price}</p>
                  <p className="text-xs text-muted-foreground mt-1">One-time payment • GST inclusive</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {plan.tags.slice(0, 3).map(tag => (
                      <Badge key={tag} variant="outline" className="text-xs border-primary/20">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="rounded-3xl bg-card/70 border border-primary/20 p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Timeline</p>
                      <p className="font-semibold text-foreground">{plan.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Designed for</p>
                      <p className="font-semibold capitalize text-foreground">{plan.ageGroup}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Meal cadence</p>
                      <p className="font-semibold text-foreground">{plan.nutrition.calories} cal • balanced macros</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="px-8" onClick={() => navigate(`/plans/${plan.id}/checkout`)}>
                  Proceed to Checkout
                </Button>
                <Button size="lg" variant="outline" className="px-8" onClick={() => navigate(`/plans/${plan.id}/start`)}>
                  Personalize & Start
                </Button>
              </div>
            </Card>

            <Card className="overflow-hidden border-none shadow-hero">
              <div className="h-64">
                <img src={plan.image} alt={plan.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 space-y-4 bg-card">
                <h3 className="text-xl font-semibold text-foreground">What’s included</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {detail.focusAreas.slice(0, 3).map(area => (
                    <li key={area.title} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                      <div>
                        <p className="font-semibold text-foreground">{area.title}</p>
                        <p>{area.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8 border-none shadow-hero bg-gradient-to-b from-primary/5 to-background">
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3">Daily Flow</p>
              <h2 className="text-2xl font-bold text-foreground mb-6">Sample Day Snapshot</h2>
              <div className="space-y-5">
                {detail.dailyStructure.map(block => (
                  <div key={block.title} className="rounded-2xl bg-card/60 p-5 border border-primary/10">
                    <p className="text-sm text-primary font-semibold">{block.timeframe}</p>
                    <p className="text-xl font-semibold text-foreground">{block.title}</p>
                    <p className="text-muted-foreground">{block.description}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8 border-none shadow-hero bg-muted/40">
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3">Highlights</p>
              <h2 className="text-2xl font-bold text-foreground mb-6">Why families choose this plan</h2>
              <div className="space-y-4">
                {(detail.overviewHighlights ?? detail.focusAreas).map(highlight => (
                  <div key={highlight.title} className="rounded-2xl bg-card p-5 border border-primary/10">
                    <p className="text-lg font-semibold text-foreground mb-1">{highlight.title}</p>
                    <p className="text-muted-foreground">{highlight.description}</p>
                  </div>
                ))}
              </div>
            </Card>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PlanOverview;


