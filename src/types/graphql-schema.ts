/**
 * TypeScript types matching the GraphQL schema
 * Generated from backend schema
 */

// Base types matching GraphQL schema exactly

export interface AppModel {
  id: number;
  name: string;
  slug: string;
  description?: string;
  user_id: number;
  status?: string;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
  disabledAt?: string;
  sources?: SourceModel[];
  destinations?: DestinationModel[];
  connections?: ConnectionModel[];
}

export interface SourceModel {
  id: number;
  app_id: number;
  name: string;
  type: string;
  url: string;
  uuid: string;
  description?: string;
  config: Record<string, any>;
  authenticated: boolean;
  createdAt: string;
  updatedAt: string;
  disabledAt?: string;
}

export interface DestinationModel {
  id: number;
  app_id: number;
  name: string;
  type: string;
  url: string;
  uuid: string;
  description?: string;
  config: Record<string, any>;
  createdAt: string;
  updatedAt: string;
  disabledAt?: string;
}

export interface ConnectionModel {
  id: number;
  app_id: number;
  source_id: number;
  destination_id: number;
  name: string;
  full_name: string;
  description?: string;
  rules: string[];
  createdAt: string;
  updatedAt: string;
  pausedAt?: string;
  disabledAt?: string;
  source?: SourceModel;
  destination?: DestinationModel;
}

// Input types for mutations

export interface CreateAppDto {
  name: string;
  description?: string;
  slug?: string;
}

export interface UpdateAppDto {
  name?: string;
  description?: string;
  slug?: string;
  is_active?: boolean;
}

export interface CreateSourceDto {
  app_id: number;
  name: string;
  type: string;
  url?: string;
  config: Record<string, any>;
}

export interface UpdateSourceDto {
  name?: string;
  type?: string;
  url?: string;
  config?: Record<string, any>;
}

export interface CreateDestinationDto {
  app_id: number;
  name: string;
  type: string;
  url: string;
  description?: string;
  config?: Record<string, any>;
}

export interface UpdateDestinationDto {
  app_id: number;
  name: string;
  type: string;
  url: string;
  description: string;
  config: Record<string, any>;
}

export interface CreateConnectionDto {
  app_id: number;
  source_id: number;
  destination_id: number;
  name: string;
  full_name: string;
  description?: string;
  rules?: string[];
}

export interface UpdateConnectionDto {
  app_id?: number;
  source_id?: number;
  destination_id?: number;
  name?: string;
  full_name?: string;
  description?: string;
  rules?: string[];
}

export interface CreateConnectionWithAllDto {
  app_id: number;
  name: string;
  full_name: string;
  description?: string;
  rules?: string[];
  source: CreateSourceDto;
  destination: CreateDestinationDto;
}
