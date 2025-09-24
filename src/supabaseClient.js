import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vtglkajwitoiasjjomzt.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ0Z2xrYWp3aXRvaWFzampvbXp0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3MzIwMTEsImV4cCI6MjA3NDMwODAxMX0.UuNRysFgRKsRirdrnMUzuuMuJ_iiuHch2j_OEJH_cTk";
export const supabase = createClient(supabaseUrl, supabaseKey);
