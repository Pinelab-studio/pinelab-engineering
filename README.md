# Pinelab Engineering

Human and AI engineering principles used at Pinelab.studio. Our engineering principles consist of these 2 components:

* [`docs/best-practices`](docs/best-practices) - General engineering guidelines at Pinelab. These are references, not drivers.
* * [`docs/workflow`](docs/workflow) - Way of working at Pinelab: Our kanban flow, expected PR handover etc. These are drivers, they instruct your agents to follow the workflow like a wizard.
* [`docs/recipes`](docs/recipes) - A collection of feature specific guides that can be invoked on demand. We only include this when researching new features, before actual implementation. 
  
# For Everyone

Please see https://plugins.pinelab.studio/ai-integration/ on how to use our best practices and recipes in your AI workflow.


# For Pinelab Developers

The Pinelab MCP exposes only `pinelab_trello`. Call it without arguments to discover board guidance and available actions.

Add the Pinelab MCP server to your harness:

```md
{
  "mcpServers": {
    "pinelab": {
      "url": "https://mcp.pinelab-studio.workers.dev/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_API_KEY"
      }
    }
  }
}
```

Trello board guidance is based on our Kanban workflow:

![Pinelab Kanban workflow](workflow.gif)

## What is expect of you

With the relevant Pinelab workflows loaded in your agent, use these prompts:

* **Intake** - happens automatically, nothing to do here. 
* **Refine** - Not needed for tasks in **Todo**. If you want to refine, prompt: `Refine Pinelab card <Trello card link>` or `Refine this for Pinelab: <description of the work>`
* **Implement** - `Implement Pinelab card <Trello card link>`
* **Self review** - :warning: Always review your own PR before asking someone else to review: `Please Pinelab review <link to PR>`
