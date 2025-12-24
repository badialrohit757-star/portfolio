import { Background3D } from "@/components/Background3D";
import { Navigation } from "@/components/Navigation";
import { PageTransition } from "@/components/PageTransition";
import { useSendMessage } from "@/hooks/use-messages";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { insertMessageSchema, type InsertMessage } from "@shared/schema";
import { motion } from "framer-motion";
import { Loader2, Mail, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const mutation = useSendMessage();

  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertMessage) => {
    mutation.mutate(data, {
      onSuccess: () => {
        toast({
          title: "Message Sent!",
          description: "I'll get back to you as soon as possible.",
          className: "bg-rave-bg border-rave-green text-white",
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  return (
    <>
      <Navigation />
      <Background3D />
      
      <PageTransition>
        <div className="max-w-5xl mx-auto mt-20 flex flex-col md:flex-row gap-12 lg:gap-24">
          
          <div className="flex-1">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-6xl font-display font-bold text-white mb-6">
                GET IN <br />
                <span className="text-stroke text-transparent">TOUCH</span>
              </h1>
              
              <p className="text-gray-400 text-lg mb-12 max-w-md">
                Have a project in mind? Looking for a developer who understands modern aesthetics?
                Drop me a message and let's create something extraordinary.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4 text-white">
                  <div className="p-3 bg-white/5 rounded-full text-rave-purple">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-mono uppercase">Email</div>
                    <div className="font-bold">hello@portfolio.dev</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-white">
                  <div className="p-3 bg-white/5 rounded-full text-rave-blue">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-mono uppercase">Location</div>
                    <div className="font-bold">San Francisco, CA</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex-1 glass-panel p-8 rounded-2xl border-l-4 border-rave-purple"
          >
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              <div>
                <label className="block text-sm font-mono text-gray-400 mb-2 uppercase">Name</label>
                <input
                  {...form.register("name")}
                  className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-rave-purple focus:ring-1 focus:ring-rave-purple transition-all"
                  placeholder="John Doe"
                />
                {form.formState.errors.name && (
                  <p className="text-red-400 text-xs mt-1">{form.formState.errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-mono text-gray-400 mb-2 uppercase">Email</label>
                <input
                  {...form.register("email")}
                  className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-rave-blue focus:ring-1 focus:ring-rave-blue transition-all"
                  placeholder="john@example.com"
                />
                {form.formState.errors.email && (
                  <p className="text-red-400 text-xs mt-1">{form.formState.errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-mono text-gray-400 mb-2 uppercase">Message</label>
                <textarea
                  {...form.register("message")}
                  rows={4}
                  className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-rave-green focus:ring-1 focus:ring-rave-green transition-all"
                  placeholder="Tell me about your project..."
                />
                {form.formState.errors.message && (
                  <p className="text-red-400 text-xs mt-1">{form.formState.errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={mutation.isPending}
                className="w-full py-4 bg-gradient-to-r from-rave-purple to-rave-blue text-white font-bold rounded-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </PageTransition>
    </>
  );
}
