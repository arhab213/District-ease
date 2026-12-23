export default function getConnectionType(value: number): string {
    const multipliers: Record<number, string> = {
      0: "ACC",
      1: "UNIQUE",
      2: "DOUBLE",
      3: "TRIPLE",
      4: "QUADRUPLE",
      5: "QUINTUPLE",
    };
  
    return multipliers[value] ?? `${value}-fold` ;
  }