export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image_url: string;
  position: number;
  visible: boolean;
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      portfolio_items: {
        Row: PortfolioItem;
        Insert: Omit<PortfolioItem, "id" | "created_at">;
        Update: Partial<Omit<PortfolioItem, "id" | "created_at">>;
      };
    };
  };
}
