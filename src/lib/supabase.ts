import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
    || "https://eispjgvnvlgzqghdgzgo.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string
    || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpc3BqZ3ZudmxnenFnaGRnemdvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4ODI1MDQsImV4cCI6MjA4ODQ1ODUwNH0.7ivzyZZuDxrBlYviip6xu_9hVGI_xELsVnSmplXJMwM";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/** Types mirroring the `leads` table */
export interface Lead {
    id?: string;
    created_at?: string;
    name: string;
    mobile: string;
    company?: string;
    email?: string;
    product?: string;
    quantity?: string;
    paper_type?: string;
    timeline?: string;
    message?: string;
    source: string;
}
