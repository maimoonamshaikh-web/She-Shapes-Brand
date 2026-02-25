import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMessageSchema, type InsertMessage } from "@shared/schema";
import { useCreateMessage } from "@/hooks/use-messages";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { useState } from "react";

export function ContactForm() {
  const mutation = useCreateMessage();
  const [submitted, setSubmitted] = useState(false);
  
  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      businessType: "",
      serviceType: "Brand Strategy",
      message: "",
    },
  });

  function onSubmit(data: InsertMessage) {
    mutation.mutate(data, {
      onSuccess: () => {
        form.reset();
        setSubmitted(true);
      },
    });
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <h4 className="text-2xl font-serif font-bold mb-4">Thanks!</h4>
        <p className="text-gray-600 font-sans">I'll be in touch within 48 hours. 🙌</p>
        <Button 
          variant="link" 
          onClick={() => setSubmitted(false)}
          className="mt-4 text-pink-600"
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-sans text-xs uppercase tracking-widest text-gray-500">Full Name</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="Your name" 
                    className="border-0 border-b-2 border-gray-200 rounded-none focus:border-pink-500 bg-transparent px-0 font-sans"
                    {...field} 
                  />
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
                <FormLabel className="font-sans text-xs uppercase tracking-widest text-gray-500">Email Address</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="your@email.com" 
                    type="email"
                    className="border-0 border-b-2 border-gray-200 rounded-none focus:border-pink-500 bg-transparent px-0 font-sans"
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FormField
            control={form.control}
            name="businessType"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-sans text-xs uppercase tracking-widest text-gray-500">Business Type</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="e.g. Ecommerce, Local Business, Startup" 
                    className="border-0 border-b-2 border-gray-200 rounded-none focus:border-pink-500 bg-transparent px-0 font-sans"
                    {...field} 
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="serviceType"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-sans text-xs uppercase tracking-widest text-gray-500">What do you need help with?</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value || ""}>
                  <FormControl>
                    <SelectTrigger className="border-0 border-b-2 border-gray-200 rounded-none focus:border-pink-500 bg-transparent px-0 font-sans">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Brand Strategy">Brand Strategy</SelectItem>
                    <SelectItem value="Content Strategy">Content Strategy</SelectItem>
                    <SelectItem value="Paid Media">Paid Media</SelectItem>
                    <SelectItem value="Shopify">Shopify</SelectItem>
                    <SelectItem value="All of the Above">All of the Above</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-sans text-xs uppercase tracking-widest text-gray-500">Message</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Tell me more about your project..." 
                  className="min-h-[100px] border-0 border-b-2 border-gray-200 rounded-none focus:border-pink-500 bg-transparent px-0 font-sans resize-none"
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button 
          type="submit" 
          disabled={mutation.isPending}
          className="w-full h-14 rounded-lg bg-gradient-brand text-white font-bold text-lg hover:opacity-90 transition-all font-sans"
        >
          {mutation.isPending ? (
            <Loader2 className="h-6 w-6 animate-spin" />
          ) : (
            "Let's Work Together →"
          )}
        </Button>
      </form>
    </Form>
  );
}
