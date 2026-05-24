import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://ffixuygfelprrctrmvje.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZmaXh1eWdmZWxwcnJjdHJtdmplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1ODQ0MDgsImV4cCI6MjA5NTE2MDQwOH0.aknqa8cheIdk2RzfGW6bJsawzJwZpS5LlocBklasLAI";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);