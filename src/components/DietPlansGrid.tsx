import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DietPlanCard from "./DietPlanCard";
import { dietPlans } from "@/data/dietPlans";

interface DietPlansGridProps {
  selectedAgeGroup: string | null;
}

const DietPlansGrid = ({ selectedAgeGroup }: DietPlansGridProps) => {
  const [filteredPlans, setFilteredPlans] = useState(dietPlans);
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedAgeGroup) {
      setFilteredPlans(dietPlans.filter(plan => plan.ageGroup === selectedAgeGroup));
    } else {
      setFilteredPlans(dietPlans);
    }
  }, [selectedAgeGroup]);

  const handleViewDetails = (planId: string) => {
    navigate(`/plans/${planId}`);
  };

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            {selectedAgeGroup ? (
              <>
                Diet Plans for{" "}
                <span className="text-primary capitalize">
                  {selectedAgeGroup === "toddlers" ? "Toddlers (1-4 years)" :
                   selectedAgeGroup === "children" ? "Children (5-12 years)" :
                   selectedAgeGroup === "teenagers" ? "Teenagers (13-18 years)" :
                   "Adults (19-100 years)"}
                </span>
              </>
            ) : (
              <>
                Featured <span className="text-primary">Diet Plans</span>
              </>
            )}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {selectedAgeGroup 
              ? "Carefully crafted nutrition plans designed specifically for this age group"
              : "Discover nutrition plans tailored for every stage of life"
            }
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPlans.map((plan, index) => (
            <div 
              key={plan.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <DietPlanCard 
                plan={plan} 
                onViewDetails={handleViewDetails}
              />
            </div>
          ))}
        </div>

        {filteredPlans.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground">
              No diet plans found for the selected age group.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default DietPlansGrid;