// Dashboard types for async event management

export enum ConnectionStatus {
  ACTIVE = 'ACTIVE',
  PAUSED = 'PAUSED',
  DISABLED = 'DISABLED',
}

export enum EventStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  DELIVERED = 'DELIVERED',
  FAILED = 'FAILED',
  RETRYING = 'RETRYING',
  DLQ = 'DLQ',
}

export enum TransformationType {
  JAVASCRIPT = 'JAVASCRIPT',
  JSONATA = 'JSONATA',
  TEMPLATE = 'TEMPLATE',
}

export enum RetryStrategy {
  LINEAR = 'LINEAR',
  EXPONENTIAL = 'EXPONENTIAL',
  FIXED = 'FIXED',
}

// Core Entities

export interface App {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  sources: Source[];
  destinations: Destination[];
  connections: Connection[];
  stats?: AppStats;
}

export interface AppStats {
  totalEvents: number;
  successfulEvents: number;
  failedEvents: number;
  retryingEvents: number;
  activeConnections: number;
}

export interface Source {
  id: string;
  appId: string;
  name: string;
  description?: string;
  type: SourceType;
  url?: string; // Webhook URL generated for this source
  config?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
  stats?: SourceStats;
}

export enum SourceType {
  WEBHOOK = 'WEBHOOK',
  API = 'API',
  SCHEDULED = 'SCHEDULED',
  CUSTOM = 'CUSTOM',
}

export interface SourceStats {
  totalEvents: number;
  lastEventAt?: string;
  eventsLast24h: number;
}

export interface Destination {
  id: string;
  appId: string;
  name: string;
  description?: string;
  type: DestinationType;
  url: string; // Target URL to send events to
  headers?: Record<string, string>;
  authType?: AuthType;
  authConfig?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
  stats?: DestinationStats;
}

export enum DestinationType {
  HTTP = 'HTTP',
  WEBHOOK = 'WEBHOOK',
  FUNCTION = 'FUNCTION',
  CUSTOM = 'CUSTOM',
}

export enum AuthType {
  NONE = 'NONE',
  BASIC = 'BASIC',
  BEARER = 'BEARER',
  API_KEY = 'API_KEY',
  OAUTH2 = 'OAUTH2',
}

export interface DestinationStats {
  totalEvents: number;
  successfulEvents: number;
  failedEvents: number;
  lastEventAt?: string;
  avgResponseTime?: number;
}

export interface Connection {
  id: string;
  appId: string;
  name: string;
  description?: string;
  sourceId: string;
  destinationId: string;
  status: ConnectionStatus;
  rules: ConnectionRules;
  createdAt: string;
  updatedAt: string;
  source?: Source;
  destination?: Destination;
  stats?: ConnectionStats;
}

export interface ConnectionRules {
  retry: RetryRules;
  dlq: DLQRules;
  transform?: TransformRules;
  filter?: FilterRules;
  rateLimit?: RateLimitRules;
}

export interface RetryRules {
  enabled: boolean;
  maxAttempts: number;
  strategy: RetryStrategy;
  backoffRate?: number; // For exponential backoff
  intervalMs?: number; // For linear/fixed backoff
  timeout?: number; // Request timeout in ms
}

export interface DLQRules {
  enabled: boolean;
  destinationId?: string; // Optional separate DLQ destination
  maxRetries?: number; // After how many retries to move to DLQ
}

export interface TransformRules {
  enabled: boolean;
  type: TransformationType;
  code?: string; // JavaScript or JSONata code
  template?: string; // Template string
}

export interface FilterRules {
  enabled: boolean;
  conditions: FilterCondition[];
  matchAll: boolean; // AND vs OR logic
}

export interface FilterCondition {
  field: string;
  operator: FilterOperator;
  value: any;
}

export enum FilterOperator {
  EQUALS = 'EQUALS',
  NOT_EQUALS = 'NOT_EQUALS',
  CONTAINS = 'CONTAINS',
  GREATER_THAN = 'GREATER_THAN',
  LESS_THAN = 'LESS_THAN',
  REGEX = 'REGEX',
  EXISTS = 'EXISTS',
}

export interface RateLimitRules {
  enabled: boolean;
  requestsPerSecond?: number;
  requestsPerMinute?: number;
  requestsPerHour?: number;
  burstSize?: number;
}

export interface ConnectionStats {
  totalEvents: number;
  successfulEvents: number;
  failedEvents: number;
  retryingEvents: number;
  dlqEvents: number;
  lastEventAt?: string;
  avgProcessingTime?: number;
}

// Event tracking

export interface Event {
  id: string;
  connectionId: string;
  sourceId: string;
  destinationId: string;
  status: EventStatus;
  payload: any;
  headers?: Record<string, string>;
  attempts: number;
  maxAttempts: number;
  error?: string;
  response?: any;
  createdAt: string;
  updatedAt: string;
  deliveredAt?: string;
  nextRetryAt?: string;
}

// Input types for creating/updating

export interface CreateAppInput {
  name: string;
  description?: string;
}

export interface UpdateAppInput {
  name?: string;
  description?: string;
}

export interface CreateSourceInput {
  appId: string;
  name: string;
  description?: string;
  type: SourceType;
  config?: Record<string, any>;
}

export interface UpdateSourceInput {
  name?: string;
  description?: string;
  type?: SourceType;
  config?: Record<string, any>;
}

export interface CreateDestinationInput {
  appId: string;
  name: string;
  description?: string;
  type: DestinationType;
  url: string;
  headers?: Record<string, string>;
  authType?: AuthType;
  authConfig?: Record<string, any>;
}

export interface UpdateDestinationInput {
  name?: string;
  description?: string;
  type?: DestinationType;
  url?: string;
  headers?: Record<string, string>;
  authType?: AuthType;
  authConfig?: Record<string, any>;
}

export interface CreateConnectionInput {
  appId: string;
  name: string;
  description?: string;
  sourceId: string;
  destinationId: string;
  status?: ConnectionStatus;
  rules: ConnectionRules;
}

export interface UpdateConnectionInput {
  name?: string;
  description?: string;
  sourceId?: string;
  destinationId?: string;
  status?: ConnectionStatus;
  rules?: Partial<ConnectionRules>;
}

// Relay-style pagination types for connections
export interface PageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor?: string;
  endCursor?: string;
}

export interface ConnectionEdge {
  node: Connection;
  cursor: string;
}

export interface ConnectionPage {
  edges: ConnectionEdge[];
  pageInfo: PageInfo;
  totalCount: number;
}
