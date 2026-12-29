"use client";

import { useEffect, useRef } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { subscribeToWorkspaceAuthSession } from "@/lib/auth/workspace-session";

/** Keeps Supabase's browser auto-refresh client alive while a staff workspace is mounted. */
export default function WorkspaceSessionKeeper() {
  const clientRef = useRef<SupabaseClient | null>(null);

  useEffect(() => {
    const session = subscribeToWorkspaceAuthSession();
    clientRef.current = session.client;

    return () => {
      session.unsubscribe();
      clientRef.current = null;
    };
  }, []);

  return null;
}
