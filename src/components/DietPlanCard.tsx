import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Star, ChefHat } from "lucide-react";

interface DietPlan {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  servings: number;
  rating: number;
  difficulty: "Easy" | "Medium" | "Advanced";
  tags: string[];
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

interface DietPlanCardProps {
  plan: DietPlan;
  onViewDetails: (planId: string) => void;
}

const DietPlanCard = ({ plan, onViewDetails }: DietPlanCardProps) => {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-hero hover:scale-105 bg-gradient-card">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={plan.image} 
          alt={plan.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute top-4 right-4">
          <Badge className="bg-primary/90 text-primary-foreground">
            {plan.difficulty}
          </Badge>
        </div>
        <div className="absolute top-4 left-4 flex items-center gap-1 bg-white/90 px-2 py-1 rounded-full">
          <Star className="w-4 h-4 text-nutrition fill-current" />
          <span className="text-sm font-medium">{plan.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-foreground">{plan.title}</h3>
        <p className="text-muted-foreground mb-4 line-clamp-2">{plan.description}</p>

        {/* Meta info */}
        <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{plan.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{plan.servings} servings</span>
          </div>
          <div className="flex items-center gap-1">
            <ChefHat className="w-4 h-4" />
            <span>{plan.difficulty}</span>
          </div>
        </div>

        {/* Nutrition info */}
        <div className="grid grid-cols-4 gap-2 mb-4 p-3 bg-muted rounded-lg">
          <div className="text-center">
            <div className="text-sm font-bold text-foreground">{plan.nutrition.calories}</div>
            <div className="text-xs text-muted-foreground">Cal</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-bold text-foreground">{plan.nutrition.protein}g</div>
            <div className="text-xs text-muted-foreground">Protein</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-bold text-foreground">{plan.nutrition.carbs}g</div>
            <div className="text-xs text-muted-foreground">Carbs</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-bold text-foreground">{plan.nutrition.fat}g</div>
            <div className="text-xs text-muted-foreground">Fat</div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {plan.tags.slice(0, 3).map((tag, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Action button */}
        <Button 
          onClick={() => onViewDetails(plan.id)}
          className="w-full"
          variant="wellness"
        >
          View Details
        </Button>
      </div>
    </Card>
  );
};

export default DietPlanCard;