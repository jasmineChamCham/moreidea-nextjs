"use client";

import { useEffect, useState } from "react";
import App from "@/App";

export default function CatchAllPage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  return isMounted ? <App /> : null;
}
