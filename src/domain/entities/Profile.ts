// domínio puro — sem framework (Clean Architecture)
export interface Profile {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  tallas: string;
}
