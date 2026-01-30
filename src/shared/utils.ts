export type TFormatMMSS = { MM: string; SS: string };

export const formatMMSS = (seconds: number): TFormatMMSS => {
  const MM = String(Math.floor(seconds / 60)).padStart(2, "0");
  const SS = String(seconds % 60).padStart(2, "0");
  return { MM, SS };
};
