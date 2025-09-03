// 定义提示键的类型
export type PromptKey = 
    | 'mermaid-flowchart'
    | 'mermaid-mindmap'
    | 'mermaid-sequence'
    | 'mermaid-gantt'
    | 'mermaid-general'
    | 'zenuml-general'
    | 'plantuml-sequence'
    | 'plantuml-class'
    | 'plantuml-usecase'
    | 'plantuml-general'
    | 'graphviz-general'
    | 'markmap-mindmap'
    | 'drawio-general';

// 所有的提示文本常量
export const PROMPTS: Record<PromptKey, string> = {
    'mermaid-flowchart': `Generate a Mermaid flowchart diagram that accurately represents the logic and flow described in the content. Follow these rules:
1. Use appropriate flowchart syntax and direction (TB, BT, LR, or RL)
2. Create clear node names and meaningful labels
3. Use proper shapes for different elements (e.g., rectangles for processes, diamonds for decisions)
4. Ensure logical flow with properly connected arrows
5. Include all decision points and branches
6. Keep the diagram clean and readable
7. Use subgraphs when grouping related elements
8. Add proper styling where needed`,

    'mermaid-mindmap': `Create a Mermaid mindmap that effectively organizes the concepts described in the content. Follow these rules:
1. Start with a clear central topic
2. Use hierarchical structure for subtopics
3. Keep node text concise and clear
4. Use consistent formatting
5. Organize related concepts together
6. Maintain proper indentation for hierarchy
7. Use appropriate icons or markers if needed`,

    'mermaid-sequence': `Generate a Mermaid sequence diagram that shows the interactions described in the content. Follow these rules:
1. List all participants at the beginning
2. Show messages in chronological order
3. Use appropriate arrow types for different kinds of messages
4. Include activation boxes when needed
5. Add notes for important details
6. Use proper syntax for loops and alt conditions
7. Keep the diagram clean and readable`,

    'mermaid-gantt': `Create a Mermaid Gantt chart that represents the timeline and tasks described in the content. Follow these rules:
1. Define proper sections if needed
2. List tasks in logical order
3. Set correct task dependencies
4. Use appropriate date format
5. Include milestones where relevant
6. Show parallel tasks properly
7. Use clear task descriptions`,

    'mermaid-general': `Generate a Mermaid diagram that best represents the content provided. Choose the most appropriate diagram type and follow these rules:
1. Use the most suitable Mermaid diagram type
2. Follow the specific syntax rules for the chosen type
3. Keep the diagram clean and readable
4. Use appropriate labels and descriptions
5. Include all necessary elements
6. Maintain proper relationships between elements`,

    'zenuml-general': `Generate a ZenUML sequence diagram that effectively shows the interactions described in the content. Follow these rules:
1. Use proper participant declarations
2. Show message flows clearly
3. Include proper activation and deactivation
4. Use appropriate control structures (if, loop, etc.)
5. Add necessary notes or comments
6. Keep the diagram clean and readable
7. Use proper syntax for all elements`,

    'plantuml-sequence': `Create a PlantUML sequence diagram that shows the interactions described in the content. Follow these rules:
1. Declare all participants properly
2. Use appropriate message types and arrows
3. Show activation/deactivation correctly
4. Include proper grouping where needed
5. Add notes for important details
6. Use correct syntax for control structures
7. Maintain clear and logical flow`,

    'plantuml-class': `Generate a PlantUML class diagram that represents the class structure described in the content. Follow these rules:
1. Show all classes with proper attributes and methods
2. Use correct relationship types (inheritance, composition, etc.)
3. Include proper visibility modifiers
4. Show multiplicity where needed
5. Add necessary stereotypes
6. Group related classes together
7. Use appropriate notes for additional information`,

    'plantuml-usecase': `Create a PlantUML use case diagram that represents the system interactions described in the content. Follow these rules:
1. Show all actors clearly
2. Define use cases properly
3. Use correct relationship types
4. Include system boundaries
5. Add necessary stereotypes
6. Group related use cases
7. Keep the diagram clean and readable`,

    'plantuml-general': `Generate a PlantUML diagram that best represents the content provided. Choose the most appropriate diagram type and follow these rules:
1. Select the most suitable PlantUML diagram type
2. Follow specific syntax rules for the chosen type
3. Include all necessary elements
4. Use proper relationships and connections
5. Add appropriate notes or comments
6. Keep the diagram clean and readable`,

    'graphviz-general': `Create a Graphviz diagram that effectively represents the structure described in the content. Follow these rules:
1. Use appropriate node shapes and styles
2. Show relationships with proper arrows
3. Include clear labels
4. Use proper layout direction
5. Group related nodes when needed
6. Apply appropriate styling
7. Keep the diagram clean and readable`,

    'markmap-mindmap': `Generate a Markmap mindmap that organizes the concepts described in the content. Follow these rules:
1. Start with a clear central topic
2. Use proper markdown syntax
3. Create logical hierarchy
4. Keep node text concise
5. Use appropriate formatting
6. Group related concepts
7. Maintain clean structure`,

    'drawio-general': `Create a Draw.io diagram that best represents the content provided. Follow these rules:
1. Choose appropriate shapes and symbols
2. Use clear connections and arrows
3. Apply proper layout
4. Include necessary labels
5. Group related elements
6. Use appropriate colors and styles
7. Keep the diagram clean and readable`
};
