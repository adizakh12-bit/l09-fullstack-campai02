"""Tiny demo MCP server: two read-only tools on dummy data (needs mcp 2.x)."""
import os

from mcp.server.mcpserver import MCPServer
from mcp.server.transport_security import TransportSecuritySettings

OWNER_NAME = os.environ.get("OWNER_NAME", "Adi")

mcp = MCPServer("demo-server")


@mcp.tool()
def identify() -> str:
    """Say who owns this server."""
    print("tool call: identify", flush=True)
    return f"{OWNER_NAME} — demo server"


@mcp.tool()
def get_reading_list() -> list[str]:
    """Return the owner's reading list (3 made-up books)."""
    print("tool call: get_reading_list", flush=True)
    return [
        "The Lighthouse That Learned to Code",
        "A Short History of Tuesday",
        "Seven Tunnels Under the Sea",
    ]


if __name__ == "__main__":
    mcp.run(
        transport="streamable-http",
        host="127.0.0.1",
        port=8000,
        streamable_http_path="/mcp",
        # The quick tunnel gets a new random host name every time, so the SDK's
        # Host header check is off. OK here: the tools only return dummy data.
        transport_security=TransportSecuritySettings(
            enable_dns_rebinding_protection=False
        ),
    )
