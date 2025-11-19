import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Link } from "react-router-dom";
import { authAPI, tokenManager } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(50, "Name must be less than 50 characters"),
  email: z.string().email("Please provide a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
  terms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
});

type SignupFormValues = z.infer<typeof signupSchema>;

const Signup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  
  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "", terms: false },
  });

  const onSubmit = async (data: SignupFormValues) => {
    setIsLoading(true);
    try {
      console.log('Submitting signup data:', { ...data, password: '***' }); // Log without password
      const response = await authAPI.signup(data);
      tokenManager.setToken(response.data.token);
      
      toast({
        title: "Success!",
        description: "Account created successfully! Please login to continue.",
      });
      
      // Redirect to login page after successful signup
      navigate("/login");
    } catch (error: any) {
      console.error('Signup error details:', error);
      toast({
        title: "Signup Failed",
        description: error.message || "An error occurred during signup. Please check all fields and try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-wellness/10 to-primary/10 flex flex-col">
      <Navbar />
      <div className="flex flex-1 items-center justify-center py-16">
        <div className="bg-card rounded-xl shadow-lg p-8 w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6 text-center text-foreground">Create your <span className="text-wellness">WellRoot</span> account</h2>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input type="text" placeholder="Your Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="you@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="Create a password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="terms"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center space-x-2">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} id="terms" />
                    </FormControl>
                    <FormLabel htmlFor="terms" className="mb-0 cursor-pointer">
                      I agree to the <span className="text-primary hover:underline">Terms & Conditions</span>
                    </FormLabel>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Creating Account..." : "Sign Up"}
              </Button>
            </form>
          </Form>
          <div className="text-center mt-6 text-muted-foreground text-sm">
            Already have an account? <Link to="/login" className="text-wellness hover:underline">Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup; 