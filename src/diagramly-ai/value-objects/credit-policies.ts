/**
 * AI 场景类型
 */
export enum AIScenario {
	NEW_DIAGRAM = "new",
	MODIFY_DIAGRAM = "modify",
	GENERATE_TITLE = "generate_title",
}

/**
 * Credit 消耗策略配置
 */
export interface CreditPolicy {
	scenario: AIScenario;
	creditsRequired: number;
	description: string;
}

/**
 * AI 操作的 Credit 消耗配置
 */
export const CREDIT_POLICIES: Record<AIScenario, CreditPolicy> = {
	[AIScenario.NEW_DIAGRAM]: {
		scenario: AIScenario.NEW_DIAGRAM,
		creditsRequired: 1,
		description: "Generate new diagram with AI",
	},
	[AIScenario.MODIFY_DIAGRAM]: {
		scenario: AIScenario.MODIFY_DIAGRAM,
		creditsRequired: 1,
		description: "Modify existing diagram with AI",
	},
	[AIScenario.GENERATE_TITLE]: {
		scenario: AIScenario.GENERATE_TITLE,
		creditsRequired: 0,
		description: "Generate diagram title",
	},
};
