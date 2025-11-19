import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Plans from "./pages/Plans";
import PlanDetails from "./pages/PlanDetails";
import PlanOverview from "./pages/PlanOverview";
import StartPlan from "./pages/StartPlan";
import PlanCheckout from "./pages/PlanCheckout";
import Courses from "./pages/Courses";
import EnrollCourse from "./pages/EnrollCourse";
import CourseCheckout from "./pages/CourseCheckout";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/plans/:planId" element={<PlanDetails />} />
          <Route path="/plans/:planId/overview" element={<PlanOverview />} />
          <Route path="/plans/:planId/start" element={<StartPlan />} />
          <Route path="/plans/:planId/checkout" element={<PlanCheckout />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:courseId/enroll" element={<EnrollCourse />} />
          <Route path="/courses/:courseId/checkout" element={<CourseCheckout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
