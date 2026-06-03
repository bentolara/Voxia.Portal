export interface ApiErrorResponse {
  code: string;
  message: string;
  correlationId?: string | null;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  errors?: ApiErrorResponse[];
}

export interface AgentInteractionResponse {
  reply: string;
  intent: "GeneralInformation" | "WeatherInformation" | "ScheduleAppointment" | "Unknown";
  tenantId: string;
  sessionId: string;
  correlationId: string;
  utcTimestamp: string;
  respondingAgent?: string | null;
}

export interface DashboardMetrics {
  totalConversations: number;
  totalMessages: number;
  totalHandoffs: number;
  pendingHandoffQueue: number;
  automationRate: number;
}

export interface DashboardConversationItem {
  conversationId: string;
  contactId: string;
  status: "Open" | "InHandoff" | "Closed";
  mode: "Bot" | "Human" | "Closed";
  lastActivityAt: string;
}

export interface DashboardOverviewResponse {
  metrics: DashboardMetrics;
  conversations: DashboardConversationItem[];
}

export interface RequestHandoffResponse {
  assignmentId: string;
  userMessage: string;
  agentsNotified: number;
}

export interface RegisterWhatsAppTemplateResponse {
  name: string;
  status: "Pending" | "Approved" | "Rejected";
}
