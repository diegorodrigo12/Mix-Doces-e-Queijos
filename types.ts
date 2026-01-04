
export enum Category {
  QUEIJOS = 'Queijos',
  DOCES = 'Doces',
  SALAMES = 'Salames',
  BEBIDAS = 'Bebidas',
  GELEIAS = 'Geleias',
  FAROFAS = 'Farofas'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  weight: string;
  category: Category;
  imageUrl: string;
  origin: string;
  isBestseller?: boolean;
  rating: number;
  reviewsCount: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  favorites: string[]; // IDs of products
}

export enum PaymentMethod {
  PIX = 'Pix',
  CREDIT_CARD = 'Cartão de Crédito',
  DEBIT_CARD = 'Cartão de Débito'
}

export enum DeliveryType {
  LOCAL = 'Entrega Local',
  PICKUP = 'Retirada na Loja'
}
