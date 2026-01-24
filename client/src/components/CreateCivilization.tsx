import { useTranslation } from "react-i18next";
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
  const { t } = useTranslation();
  const form = useForm<InsertCivilization>({
    resolver: zodResolver(insertCivilizationSchema),
    defaultValues: {
      name: "",
      motto: "",
    },
  });

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center p-4">
      <Card className="w-full max-w-lg p-8 space-y-8" data-testid="card-create-civilization">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center border border-primary/30">
            <Crown className="w-10 h-10 text-primary" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-serif font-bold text-gradient-gold">
              {t("create.title")}
            </h1>
            <p className="text-muted-foreground">
              {t("create.subtitle")}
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
                    {t("create.nameLabel")}
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t("create.namePlaceholder")}
                      {...field}
                      data-testid="input-civilization-name"
                    />
                  </FormControl>
                  <FormDescription>
                    {t("create.nameDescription")}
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
                    {t("create.mottoLabel")}{" "}
                    <span className="text-muted-foreground font-normal">
                      {t("create.mottoOptional")}
                    </span>
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={t("create.mottoPlaceholder")}
                      className="resize-none"
                      rows={2}
                      {...field}
                      data-testid="input-civilization-motto"
                    />
                  </FormControl>
                  <FormDescription>
                    {t("create.mottoDescription")}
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
                  {t("create.submitting")}
                </>
              ) : (
                <>
                  <Crown className="w-4 h-4 mr-2" />
                  {t("create.submitButton")}
                </>
              )}
            </Button>
          </form>
        </Form>

        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            {t("create.startingStats")}
          </p>
          <p className="text-xs text-muted-foreground">
            {t("create.startingEra")}
          </p>
        </div>
      </Card>
    </div>
  );
}
