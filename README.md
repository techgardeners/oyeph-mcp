# ¡oyePH! · Panama Property Owner Library

¡oyePH! helps property owners in Panama work together on problems in their building. Neighbors can use the public library to check what a rule says, compare sources and prepare a joint request for their building management.

This repository documents the **hosted, read-only MCP server**. It contains the public registry manifest, configuration examples and a connection check. The service runs at ¡oyePH! and needs no local installation.

[Set up in English](https://oyeph.com/en/mcp) · [Configurar en español](https://oyeph.com/es/mcp) · [ChatGPT](https://oyeph.com/en/mcp/chatgpt) · [Claude](https://oyeph.com/en/mcp/claude) · [Other clients](https://oyeph.com/en/mcp/config)

[Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/com.oyeph%2Fpublic-library/versions/1.0.0) · [MCP Marketplace](https://mcp-marketplace.io/server/oyeph-panama-property-owner-library)

## Connect

Use **https://oyeph.com/mcp** as a remote Streamable HTTP server. Leave authentication blank. No API key or ¡oyePH! account is required.

For clients that use `mcpServers`, merge this entry into your existing configuration. Field names depend on the client.

```json
{
  "mcpServers": {
    "oyeph": {
      "type": "http",
      "url": "https://oyeph.com/mcp"
    }
  }
}
```

### Claude Code

```sh
claude mcp add --transport http oyeph https://oyeph.com/mcp
```

Alternatively, install the plugin in Claude Code from the project’s own marketplace. Choose one connection method to avoid duplicate tools.

```sh
claude plugin marketplace add techgardeners/oyeph-mcp
claude plugin install oyeph@oyeph
```

### Gemini CLI

```sh
gemini extensions install https://github.com/techgardeners/oyeph-mcp
```

The extension registers the remote endpoint via `httpUrl`. Check it with `gemini mcp list`.

### Cursor

Merge the `oyeph` entry in [mcp.json](mcp.json) into your project's `.cursor/mcp.json`. Enable the server under MCP settings.

### Codex

Install from the project’s own marketplace with a recent Codex CLI.

```sh
codex plugin marketplace add https://github.com/techgardeners/oyeph-mcp.git
codex plugin add oyeph@oyeph
```

Alternatively, configure the same server directly in `config.toml`.

```toml
[mcp_servers.oyeph]
url = "https://oyeph.com/mcp"
```

### Kiro

[Add to Kiro](https://kiro.dev/launch/mcp/add?name=oyeph&config=%7B%22url%22%3A%22https%3A%2F%2Foyeph.com%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D)

Review the endpoint before confirming. The link leaves tool approvals under your control.

### VS Code

In `.vscode/mcp.json`, add the server to the `servers` object.

```json
{"servers":{"oyeph":{"type":"http","url":"https://oyeph.com/mcp"}}}
```

## Ask a question

- Find the guide about enclosing a balcony. What should our neighbors check together before requesting a change to the facade? Link to the source.
- Compare the original wording and documented amendments to Article 32 of Law 284. Show the official publication and any editorial warnings.
- Find public PH listings in El Cangrejo associated with Grupo Rical. Flag incomplete developer information.

| Tool | Purpose | Example input |
| --- | --- | --- |
| `search` | Find guides, statutes, articles and public pages. | `{"query":"balcony","language":"en"}` |
| `fetch` | Read a search result. Pass the returned `nextOffset` as `offset` to continue. | `{"id":"guide:guia-31","language":"en"}` |
| `get_article` | Read an article with source links, recorded changes and an editorial consolidation when available. | `{"source":"ley-284","number":32,"language":"en"}` |
| `search_ph` | Search public buildings by name, area or developer. | `{"area":"El Cangrejo","developer":"Grupo Rical"}` |
| `get_ph` | Look up a public listing by the ID returned by `search_ph`. | Use the exact returned `id`. |

All tools accept `language` set to `es` or `en`. Statutory text stays in Spanish. Preserve source URLs, dates and warnings. Transcriptions can contain errors and a consolidated text is an editorial aid. Check the original publication before relying on a legal answer. The directory has partial coverage of developers.

## En español

¡oyePH! ayuda a los propietarios de Panamá a organizarse y pedir respuestas juntos. Conecta tu asistente a **https://oyeph.com/mcp** mediante Streamable HTTP, sin autenticación. Puedes consultar las guías, buscar leyes y artículos, comparar reformas y encontrar edificios por nombre, zona o promotora.

Prueba esta pregunta. «¿Qué debemos revisar los vecinos antes de solicitar un cambio en la fachada? Busca la guía sobre balcones y cita la fuente oficial».

Consulta las advertencias editoriales y contrasta cada artículo con la publicación oficial. No compartas documentos personales, información privada de tu comunidad ni contraseñas.

## Privacy and support

Only public information is accessible. The server cannot read member accounts, private case files, votes or uploaded evidence, or perform changes. Do not send sensitive data. Your assistant provider may process the conversation under its own terms.

[Privacy](https://oyeph.com/en/privacidad) · [Privacidad](https://oyeph.com/es/privacidad) · [Contact](https://oyeph.com/en/contacto) · [Public tool definitions](https://oyeph.com/.well-known/mcp/server-card.json)

To check the connection using Node.js 22 or later, run `node check.mjs`. It initializes MCP, lists the tools and checks a public search. A browser requesting HTML opens the setup guide. A plain GET can return 405 because MCP queries use POST.

## Rights

All rights reserved. The hosted MCP endpoint is free to use for public queries. This repository does not grant an open-source license. Third-party publications and trademarks remain subject to their respective rights.
