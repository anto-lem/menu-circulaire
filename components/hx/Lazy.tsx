"use client";

import dynamic from "next/dynamic";

/** Les effets sous la ligne de flottaison arrivent après le premier affichage. */
export const CapsuleStackLazy = dynamic(() => import("./CapsuleStack"), { ssr: false });
export const RisingFramesLazy = dynamic(() => import("./RisingFrames"), { ssr: false });
