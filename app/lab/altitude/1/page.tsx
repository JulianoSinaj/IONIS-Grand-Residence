import type { Metadata } from "next";
import { Altitude } from "../_parts/altitude";
import { LabBar, LabList } from "../_parts/lab";

export const metadata: Metadata = { title: "Lab 1 · Shkalla" };

export default function AltitudeLab1() {
  return (
    <>
      <LabBar current="ladder" />
      <Altitude version="ladder" />
      <LabList current="ladder" />
    </>
  );
}
