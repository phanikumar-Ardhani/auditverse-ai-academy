import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { profileSchema } from "./validation";

export const updateProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(profileSchema)
  .handler(async ({ data, context }) => {
    const { data: profile, error } = await context.supabase.from("profiles")
      .update({ display_name: data.displayName }).eq("id", context.userId)
      .select("id, display_name, avatar_url").single();
    if (error || !profile) throw new Error("Your profile could not be saved. Please try again.");
    return profile;
  });