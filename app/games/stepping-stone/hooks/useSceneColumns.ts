"use client";

import useMediaQuery from "@/app/hooks/useMediaQuery";
import { COLUMNS_NARROW, COLUMNS_WIDE, WIDE_QUERY } from "../utils/constants";

/* number of stone columns that fit the scene: five on desktop, three otherwise */
export default function useSceneColumns(): number {
  return useMediaQuery(WIDE_QUERY) ? COLUMNS_WIDE : COLUMNS_NARROW;
}
