import type { Metadata } from "next";
import { Altitude } from "../_parts/altitude";
import { LabBar, LabList } from "../_parts/lab";

export const metadata: Metadata = { title: "Lab 3 · Prerja" };

export default function AltitudeLab3() {
  return (
    <>
      <LabBar current="cut" />
      <Altitude version="cut" />
      <LabList current="cut" />
    </>
  );
}
