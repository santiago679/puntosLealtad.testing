export class LoyaltyPoints {
  private points: number = 0;
  private accumulationsToday: number = 0;
  private lastAccumulationDate: string | null = null;

  private today(): string {
    return new Date().toDateString();
  }

  acumular(amount: number): void {
    if (amount <= 0) {
      throw new Error("Los puntos a acumular deben ser mayores a 0");
    }

    const today = this.today();
    
    if (this.lastAccumulationDate !== today) {
      this.accumulationsToday = 0;
      this.lastAccumulationDate = today;
    }

    if (this.accumulationsToday >= 3) {
      throw new Error("Máximo 3 acumulaciones por día");
    }

    this.points += amount;
    this.accumulationsToday++;
  }

  redimir(amount: number): void {
    if (amount <= 0) {
      throw new Error("Los puntos a redimir deben ser mayores a 0");
    }

    if (amount > this.points) {
      throw new Error("Puntos insuficientes");
    }

    this.points -= amount;
  }

  obtenerPuntos(): number {
    return this.points;
  }
}
