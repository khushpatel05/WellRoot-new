import { useState } from "react";
import Navbar from "@/components/Navbar";
import AgeGroupFilter from "@/components/AgeGroupFilter";
import DietPlansGrid from "@/components/DietPlansGrid";

const Plans = () => {
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<string | null>(null);

  const handleAgeGroupSelect = (groupId: string) => {
    setSelectedAgeGroup(selectedAgeGroup === groupId ? null : groupId);
  };

  return (
    <div className="min-h-screen pt-16">
      <Navbar />
      {/* Hero Section for Plans */}
      <section className="bg-gradient-to-br from-primary/10 to-wellness/10 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
            Nutrition <span className="text-primary">Plans</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover personalized diet plans crafted for every age group. 
            From toddlers to seniors, find the perfect nutrition plan for optimal health.
          </p>
        </div>
      </section>

      <AgeGroupFilter 
        selectedGroup={selectedAgeGroup}
        onGroupSelect={handleAgeGroupSelect}
      />
      <DietPlansGrid selectedAgeGroup={selectedAgeGroup} />
    </div>
  );
};

export default Plans;