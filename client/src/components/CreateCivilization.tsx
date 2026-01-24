import { Card } from "@/components/ui/card";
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
  FormDescription,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertCivilizationSchema, type InsertCivilization } from "@shared/schema";
import { Crown, Scroll, Sparkles } from "lucide-react";

interface CreateCivilizationProps {
  onSubmit: (data: InsertCivilization) => void;
  isLoading?: boolean;
}

export function CreateCivilization({
  onSubmit,
  isLoading = false,
}: CreateCivilizationProps) {
  const form = useForm<InsertCivilization>({
    resolver: zodResolver(insertCivilizationSchema),
    defaultValues: {
      name: "",
      motto: "",
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-lg p-8 space-y-8" data-testid="card-create-civilization">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center border border-primary/30">
            <Crown className="w-10 h-10 text-primary" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-serif font-bold text-gradient-gold">
              Found Your Civilization
            </h1>
            <p className="text-muted-foreground">
              Name your civilization and begin your journey through the ages.
              Your decisions will shape history.
            </p>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Scroll className="w-4 h-4" />
                    Civilization Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., The Eternal Empire"
                      {...field}
                      data-testid="input-civilization-name"
                    />
                  </FormControl>
                  <FormDescription>
                    Choose a name that will echo through the ages
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="motto"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Civilization Motto{" "}
                    <span className="text-muted-foreground font-normal">
                      (optional)
                    </span>
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Through knowledge, we prevail"
                      className="resize-none"
                      rows={2}
                      {...field}
                      data-testid="input-civilization-motto"
                    />
                  </FormControl>
                  <FormDescription>
                    A guiding principle for your people
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isLoading}
              data-testid="button-create-civilization"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                  Founding...
                </>
              ) : (
                <>
                  <Crown className="w-4 h-4 mr-2" />
                  Found Civilization
                </>
              )}
            </Button>
          </form>
        </Form>

        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Starting Stats: 50 Stability, 50 Influence, 50 Knowledge, 50 Prosperity
          </p>
          <p className="text-xs text-muted-foreground">
            Era: Nomadic Era
          </p>
        </div>
      </Card>
    </div>
  );
}
