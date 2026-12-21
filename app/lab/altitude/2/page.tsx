import type { Metadata } from "next";
import { Altitude } from "../_parts/altitude";
import { LabBar, LabList } from "../_parts/lab";

export const metadata: Metadata = { title: "Lab 2 · Fasada" };

export default function AltitudeLab2() {
  return (
    <>
      <LabBar current="facade" />
      <Altitude version="facade" />
      <LabList current="facade" />
    </>
  );
}
