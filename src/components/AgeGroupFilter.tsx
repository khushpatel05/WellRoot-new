import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Baby, Users, GraduationCap, Heart } from "lucide-react";

interface AgeGroup {
  id: string;
  label: string;
  range: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  description: string;
}

const ageGroups: AgeGroup[] = [
  {
    id: "toddlers",
    label: "Toddlers",
    range: "1-4 years",
    icon: Baby,
    color: "wellness",
    description: "Gentle nutrition for growing minds and bodies"
  },
  {
    id: "children",
    label: "Children",
    range: "5-12 years",
    icon: GraduationCap,
    color: "nutrition",
    description: "Building healthy eating habits for active kids"
  },
  {
    id: "teenagers",
    label: "Teenagers",
    range: "13-18 years",
    icon: Users,
    color: "health",
    description: "Balanced nutrition for growing teens"
  },
  {
    id: "adults",
    label: "Adults",
    range: "19-100 years",
    icon: Heart,
    color: "primary",
    description: "Comprehensive wellness for every adult stage"
  }
];

interface AgeGroupFilterProps {
  selectedGroup: string | null;
  onGroupSelect: (groupId: string) => void;
}

const AgeGroupFilter = ({ selectedGroup, onGroupSelect }: AgeGroupFilterProps) => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Choose Your <span className="text-primary">Age Group</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover personalized nutrition plans designed specifically for each life stage
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ageGroups.map((group) => {
            const isSelected = selectedGroup === group.id;
            return (
              <Card 
                key={group.id}
                className={`p-6 cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-hero ${
                  isSelected 
                    ? 'ring-2 ring-primary shadow-hero bg-gradient-card' 
                    : 'hover:shadow-card'
                }`}
                onClick={() => onGroupSelect(group.id)}
              >
                <div className="text-center">
                  <div className={`inline-flex p-4 rounded-full mb-4 ${
                    group.color === 'wellness' ? 'bg-wellness/10' :
                    group.color === 'nutrition' ? 'bg-nutrition/10' :
                    group.color === 'health' ? 'bg-health/10' :
                    'bg-primary/10'
                  }`}>
                    <group.icon className={`w-8 h-8 ${
                      group.color === 'wellness' ? 'text-wellness' :
                      group.color === 'nutrition' ? 'text-nutrition' :
                      group.color === 'health' ? 'text-health' :
                      'text-primary'
                    }`} />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2 text-foreground">
                    {group.label}
                  </h3>
                  
                  <p className="text-sm font-medium mb-3 text-muted-foreground">
                    {group.range}
                  </p>
                  
                  <p className="text-sm text-muted-foreground mb-4">
                    {group.description}
                  </p>
                  
                  <Button 
                    variant={isSelected ? group.color as any : "outline"}
                    size="sm"
                    className="w-full"
                  >
                    {isSelected ? "Selected" : "Select"}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AgeGroupFilter;