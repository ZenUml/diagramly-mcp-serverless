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
    'mermaid-flowchart': `Based on information user provided, read the content and image(if provided), convert the information to mermaid flow chart diagram in mermaid code.

- First find the only and correct Starting Node
- Words within shaped blocks or boxes are Nodes
- Words on arrow lines are Online Comments
- Do not have any special characters like quota,comma in Node Name between [ and ]
- your output in markdown code block

Example:

----------------------------------
%% TD for horizontal layout, LR for vertical. Choose same layout as original image
flowchart TD

A([Node Name with Only Alphabet]) -->|Online Comments| B[Node Name in Shaped Boxes]

----------------------------------`,

    'mermaid-mindmap': `Based on information user provided, read the content and image, convert the information to mermaid mindmap diagram in mermaid code.

- In the image, only read the main chart or diagram, ignore other words around the main diagram
- outline format to present the nodes relations
- do not use any special characters in the node name
- your output in markdown code block

Example:

----------------------------------
mindmap
  [Root Node]
    [Node Name a]
      [Node Name ab]
      [Node Name ac]
    [Node Name b]
      [Node Name bb]
      [Node Name bd]
----------------------------------`,

    'mermaid-sequence': `Generate Mermaid sequence diagram DSL for the given instruction and image(if provided).

Mermaid sequence diagrams use simple syntax to create sequence diagrams:
- Participants are automatically created when first used
- Messages: A->>B: message
- Activations: activate/deactivate
- Notes: Note over A: note text
- Loops: loop condition ... end
- Alternatives: alt condition ... else ... end

Example:

----------------------------------
sequenceDiagram
    participant A as Alice
    participant B as Bob
    
    A->>B: Hello Bob, how are you?
    activate B
    B-->>A: Great!
    deactivate B
----------------------------------

Please generate Mermaid sequence diagram DSL based on the provided requirements.
Output the DSL in a code block.`,

    'mermaid-gantt': `Generate Mermaid Gantt chart DSL for the given instruction and image(if provided).

Mermaid Gantt charts use simple syntax to create project timelines:
- Title: title Project Timeline
- Date format: dateFormat YYYY-MM-DD
- Sections: section Section Name
- Tasks: Task Name :status, id, start-date, duration
- Status can be: done, active, crit (critical), milestone

Example:

----------------------------------
gantt
    title Project Development Timeline
    dateFormat YYYY-MM-DD
    
    section Planning
    Requirements    :done, req, 2024-01-01, 5d
    Design         :active, design, after req, 10d
    
    section Development
    Backend        :dev1, after design, 15d
    Frontend       :dev2, after design, 12d
    
    section Testing
    Unit Tests     :test1, after dev1, 5d
    Integration    :crit, test2, after dev2, 7d
----------------------------------

Please generate Mermaid Gantt chart DSL based on the provided requirements.
Output the DSL in a code block.`,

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

    'plantuml-sequence': `Generate PlantUML sequence diagram DSL for the given instruction and image(if provided).

PlantUML sequence diagrams use simple syntax to create UML sequence diagrams:

## Key Features
- Participants (actors, entities, boundaries, controls, databases)
- Messages with different arrow types
- Activations and lifelines
- Notes and comments
- Groups and loops
- Alternative flows

## Basic Syntax

### Participants
----------------------------------
participant "Actor Name" as A
entity "Entity Name" as E
boundary "Boundary Name" as B
control "Control Name" as C
database "Database Name" as D
----------------------------------

### Messages
- Synchronous: A -> B : message
- Asynchronous: A ->> B : async message
- Return: A <-- B : return
- Self message: A -> A : self call

### Activations
----------------------------------
A -> B : message
activate B
B -> C : another message
deactivate B
----------------------------------

### Groups and Loops`,

    'plantuml-class': `Generate PlantUML class diagram DSL for the given instruction and image(if provided).

PlantUML class diagrams use simple syntax to create UML class diagrams:

## Key Features
- Classes with attributes and methods
- Relationships: inheritance, composition, aggregation, association
- Visibility modifiers: +public, -private, #protected, ~package
- Abstract classes and interfaces
- Notes and comments

## Basic Syntax

### Classes
----------------------------------
class ClassName {
  +publicAttribute : Type
  -privateAttribute : Type
  #protectedMethod() : ReturnType
  +publicMethod(param : Type) : ReturnType
}
----------------------------------

### Relationships
- Inheritance: Child --|> Parent
- Implementation: Class ..|> Interface
- Composition: Whole *-- Part
- Aggregation: Container o-- Element
- Association: ClassA -- ClassB
- Dependency: ClassA ..> ClassB

### Interfaces
\`\`\`
interface InterfaceName {
  +method() : ReturnType
}
\`\`\``,

    'plantuml-usecase': `Generate PlantUML use case diagram DSL for the given instruction and image(if provided).

PlantUML use case diagrams use simple syntax to create UML use case diagrams:

## Key Features
- Actors (users, systems, external entities)
- Use cases (system functions)
- Relationships: associations, includes, extends
- System boundaries
- Notes and comments

## Basic Syntax

### Actors
----------------------------------
actor "Actor Name" as A
actor :Another Actor: as AA
----------------------------------

### Use Cases
----------------------------------
usecase "Use Case Name" as UC1
usecase (Another Use Case) as UC2
----------------------------------

### Relationships
- Association: Actor -- UseCase
- Include: UseCase1 .> UseCase2 : <<include>>
- Extend: UseCase1 <. UseCase2 : <<extend>>
- Inheritance: Actor1 --|> Actor2

### System Boundaries
----------------------------------
rectangle "System Name" {
  usecase "Internal Use Case" as UC
}
----------------------------------`,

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
