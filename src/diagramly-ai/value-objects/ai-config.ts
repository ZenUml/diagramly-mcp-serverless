/**
 * AI 服务配置管理
 */

/**
 * AI 模型配置
 */
export interface AIModelConfig {
	model: string;
	temperature: number;
	maxTokens: number;
}

/**
 * AI 提供商类型
 */
export enum AIProvider {
	DATABRICKS = "databricks",
	OPENROUTER = "openrouter",
}

/**
 * Databricks AI 服务配置
 */
export interface DatabricksConfig {
	endpoint: string;
	modelName: string; // Databricks endpoint name to use as model
	token?: string; // Optional for notebook environments
	temperature: number;
	maxTokens: number;
}

/**
 * OpenRouter AI 服务配置
 */
export interface OpenRouterConfig {
	apiKey: string;
	baseUrl: string;
	model: string;
	temperature: number;
	maxTokens: number;
}

/**
 * AI 服务配置 (保留用于向后兼容)
 */
export interface AIServiceConfig {
	apiKey: string;
	baseUrl: string;
	defaultModel: AIModelConfig;
}

/**
 * 获取 AI 模型配置
 * 优先从环境变量读取，否则使用默认值
 */
export function getAIModelConfig(): AIModelConfig {
	return {
		model: process.env.AI_MODEL || "anthropic/claude-sonnet-4",
		temperature: Number(process.env.AI_TEMPERATURE) || 0.2,
		maxTokens: Number(process.env.AI_MAX_TOKENS) || 10000,
	};
}

/**
 * 默认的 AI 模型配置（保留用于向后兼容）
 */
export const DEFAULT_AI_MODEL_CONFIG: AIModelConfig = getAIModelConfig();

/**
 * 获取 Databricks 配置
 */
export function getDatabricksConfig(): DatabricksConfig | null {
	const endpoint = process.env.DATABRICKS_CLAUDE_ENDPOINT;

	if (!endpoint) {
		return null;
	}

	// Parse the Databricks endpoint to extract baseURL and endpoint name
	// From: https://workspace.cloud.databricks.net/serving-endpoints/endpoint-name/invocations
	// To: baseURL: https://workspace.cloud.databricks.net/serving-endpoints
	//     modelName: endpoint-name
	const match = endpoint.match(
		/(https:\/\/[^\/]+\/serving-endpoints\/)([^\/]+)(\/invocations)?/,
	);

	if (!match) {
		console.error(
			"Invalid Databricks endpoint format. Expected: https://workspace.cloud.databricks.net/serving-endpoints/endpoint-name/invocations",
		);
		return null;
	}

	const baseURL = match[1].replace(/\/$/, ""); // Remove trailing slash
	const endpointName = match[2];

	return {
		endpoint: baseURL,
		modelName: endpointName, // Use endpoint name as model name
		token: process.env.DATABRICKS_TOKEN, // Optional for notebook environments
		temperature: Number(process.env.AI_TEMPERATURE) || 0.2,
		maxTokens: Number(process.env.AI_MAX_TOKENS) || 10000,
	};
}

/**
 * 获取 OpenRouter 配置
 */
export function getOpenRouterConfig(): OpenRouterConfig | null {
	const apiKey = process.env.OPENAI_API_KEY;
	const baseUrl = process.env.OPENAI_BASEURL;

	if (!apiKey || !baseUrl) {
		return null;
	}

	return {
		apiKey,
		baseUrl,
		model: "anthropic/claude-sonnet-4", // Locked to Claude Sonnet 4
		temperature: Number(process.env.AI_TEMPERATURE) || 0.2,
		maxTokens: Number(process.env.AI_MAX_TOKENS) || 10000,
	};
}

/**
 * 获取 AI 服务配置 (保留用于向后兼容)
 * 从环境变量中读取配置信息
 */
export function getAIServiceConfig(): AIServiceConfig {
	const apiKey = process.env.OPENAI_API_KEY || "";
	const baseUrl = process.env.OPENAI_BASEURL || "";

	if (!apiKey) {
		throw new Error("OPENAI_API_KEY environment variable is required");
	}

	if (!baseUrl) {
		throw new Error("OPENAI_BASEURL environment variable is required");
	}

	return {
		apiKey,
		baseUrl,
		defaultModel: getAIModelConfig(),
	};
}

// Simplified to only Claude Sonnet 4
export const CLAUDE_SONNET_4_MODEL = "anthropic/claude-sonnet-4";
export const CLAUDE_SONNET_4_DISPLAY_NAME = "Claude 4.5 Sonnet";

/**
 * Model mapping for backwards compatibility
 */
export const modelMap: Record<string, string> = {
	[CLAUDE_SONNET_4_MODEL]: CLAUDE_SONNET_4_DISPLAY_NAME,
};

/**
 * Get the model display name
 */
export function getModelDisplayName(model?: string): string {
	if (model && modelMap[model]) {
		return modelMap[model];
	}
	return CLAUDE_SONNET_4_DISPLAY_NAME;
}

/**
 * AI 图表生成响应格式
 */
export interface AIDiagramResponse {
	code: string;
	title?: string;
}

/**
 * AI 图表修改响应格式
 */
export interface AIDiagramModifyResponse {
	code: string;
}
