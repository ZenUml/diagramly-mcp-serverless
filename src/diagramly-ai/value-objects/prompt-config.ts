/**
 * AI Prompt 配置类型定义
 */

/**
 * Prompt 模板类型
 */
export enum PromptTemplate {
	NEW = "new",
	MODIFY = "modify",
}

/**
 * 单个 Prompt 配置
 */
export interface PromptConfig {
	template: PromptTemplate;
	content: string;
}

/**
 * 语言和图表类型组合的 Prompt 配置
 */
export interface DiagramPromptConfig {
	languageKey: string;
	subTypeKey: string;
	prompts: {
		[PromptTemplate.NEW]: string;
		[PromptTemplate.MODIFY]: string;
	};
}

/**
 * Prompt 配置管理器接口
 */
export interface IPromptConfigManager {
	/**
	 * 获取指定语言和子类型的 prompt
	 */
	getPrompt(
		languageKey: string,
		subTypeKey: string,
		template: PromptTemplate,
	): string | undefined;

	/**
	 * 获取所有可用的 prompt 配置
	 */
	getAllConfigs(): DiagramPromptConfig[];

	/**
	 * 检查是否支持指定的语言和子类型组合
	 */
	isSupported(languageKey: string, subTypeKey: string): boolean;
}
