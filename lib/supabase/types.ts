// Type definitions untuk Supabase Database
// Generate ulang dengan: npx supabase gen types typescript --local

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      // ==================== USERS PROFILE ====================
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          business_name: string;
          avatar_url: string | null;
          phone: string | null;
          address: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name: string;
          business_name: string;
          avatar_url?: string | null;
          phone?: string | null;
          address?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string;
          business_name?: string;
          avatar_url?: string | null;
          phone?: string | null;
          address?: string | null;
          updated_at?: string;
        };
      };

      // ==================== PRODUCTS ====================
      products: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          category: string;
          price: number;
          cost_price: number;
          stock: number;
          min_stock: number;
          unit: string;
          barcode: string | null;
          image_url: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          category: string;
          price: number;
          cost_price?: number;
          stock?: number;
          min_stock?: number;
          unit?: string;
          barcode?: string | null;
          image_url?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          name?: string;
          category?: string;
          price?: number;
          cost_price?: number;
          stock?: number;
          min_stock?: number;
          unit?: string;
          barcode?: string | null;
          image_url?: string | null;
          is_active?: boolean;
          updated_at?: string;
        };
      };

      // ==================== TRANSACTIONS ====================
      transactions: {
        Row: {
          id: string;
          user_id: string;
          type: 'sale' | 'purchase' | 'adjustment';
          total_amount: number;
          profit: number;
          payment_method: string;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          type: 'sale' | 'purchase' | 'adjustment';
          total_amount: number;
          profit?: number;
          payment_method?: string;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          type?: 'sale' | 'purchase' | 'adjustment';
          total_amount?: number;
          profit?: number;
          payment_method?: string;
          notes?: string | null;
        };
      };

      // ==================== TRANSACTION ITEMS ====================
      transaction_items: {
        Row: {
          id: string;
          transaction_id: string;
          product_id: string;
          product_name: string;
          quantity: number;
          price: number;
          subtotal: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          transaction_id: string;
          product_id: string;
          product_name: string;
          quantity: number;
          price: number;
          subtotal: number;
          created_at?: string;
        };
        Update: {
          quantity?: number;
          price?: number;
          subtotal?: number;
        };
      };

      // ==================== STOCK MOVEMENTS ====================
      stock_movements: {
        Row: {
          id: string;
          user_id: string;
          product_id: string;
          type: 'in' | 'out' | 'adjustment';
          quantity: number;
          reference_id: string | null;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          product_id: string;
          type: 'in' | 'out' | 'adjustment';
          quantity: number;
          reference_id?: string | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          type?: 'in' | 'out' | 'adjustment';
          quantity?: number;
          notes?: string | null;
        };
      };

      // ==================== AI SCAN LOGS ====================
      scan_logs: {
        Row: {
          id: string;
          user_id: string;
          image_url: string | null;
          detected_products: Json;
          ai_provider: 'kolosal' | 'yolov8' | 'manual';
          processing_time_ms: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          image_url?: string | null;
          detected_products: Json;
          ai_provider: 'kolosal' | 'yolov8' | 'manual';
          processing_time_ms?: number;
          created_at?: string;
        };
        Update: {
          detected_products?: Json;
          ai_provider?: 'kolosal' | 'yolov8' | 'manual';
        };
      };
    };

    Views: {
      [_ in never]: never;
    };

    Functions: {
      [_ in never]: never;
    };

    Enums: {
      transaction_type: 'sale' | 'purchase' | 'adjustment';
      stock_movement_type: 'in' | 'out' | 'adjustment';
      ai_provider: 'kolosal' | 'yolov8' | 'manual';
    };
  };
}

// Helper types untuk kemudahan penggunaan
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Product = Database['public']['Tables']['products']['Row'];
export type Transaction = Database['public']['Tables']['transactions']['Row'];
export type TransactionItem = Database['public']['Tables']['transaction_items']['Row'];
export type StockMovement = Database['public']['Tables']['stock_movements']['Row'];
export type ScanLog = Database['public']['Tables']['scan_logs']['Row'];

// Insert types
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert'];
export type ProductInsert = Database['public']['Tables']['products']['Insert'];
export type TransactionInsert = Database['public']['Tables']['transactions']['Insert'];
export type TransactionItemInsert = Database['public']['Tables']['transaction_items']['Insert'];
export type StockMovementInsert = Database['public']['Tables']['stock_movements']['Insert'];
export type ScanLogInsert = Database['public']['Tables']['scan_logs']['Insert'];
