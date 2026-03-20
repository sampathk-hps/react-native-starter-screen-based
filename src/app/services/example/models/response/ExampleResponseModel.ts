// ============================================================
// EXAMPLE RESPONSE MODEL
// ============================================================
// Mirrors the raw API response shape. The mapping function
// below converts the raw payload into the typed app model,
// handling null/undefined fields safely.
// ============================================================

// Raw API response shape (mirrors backend JSON)
export interface ExampleItemRaw {
  id: number;
  title: string | null;
  // TODO: Add fields matching your API response
}

// Typed app model (safe, non-nullable fields)
export interface ExampleItemModel {
  id: number;
  title: string;
}

// Mapping function — converts raw → app model
export const mapExampleItem = (raw: any): ExampleItemModel[] => [
  {
    id: raw.id,
    title: raw.title ?? '',
  },
];
