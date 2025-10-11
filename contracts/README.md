# MemoryChain Smart Contracts

## Architecture

### AgentRegistry.sol

- Manages all agents created by users
- Stores agent metadata (name, type, owner)
- Handles agent creation, updates, deletion

### MemoryStorage.sol

- Links memories to agents
- Stores Avail DA transaction hashes
- Tracks memory count per agent
- Emits events for Blockscout indexing

### MemoryNFT.sol

- ERC-721 tokens representing memory ownership
- Optional: Memory marketplace functionality

## Events

- AgentCreated(agentId, owner, agentType)
- MemoryAdded(agentId, memoryId, availTxHash)
- AgentUpdated(agentId, timestamp)
